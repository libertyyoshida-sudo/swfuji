import test from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
import {requestMode,covers,buildRequest,newIdempotencyKey,renderServices,renderHosts,formatSlot,flowMessage} from '../src/booking-flow.mjs';
import {createAccountClient} from '../src/account-client.mjs';
const sid='11111111-1111-4111-8111-111111111111',hid='22222222-2222-4222-8222-222222222222';
const svc={service_slot_id:sid,title:'Tea <b>',category:'experience',sport_code:null,starts_at:'2026-12-04T01:30:00Z',ends_at:'2026-12-04T02:30:00Z',remaining:3};
const host={host_slot_id:hid,public_name:'Guide <i>',starts_at:'2026-12-04T01:00:00Z',ends_at:'2026-12-04T03:00:00Z'};
test('request mode: service only, host only, combination',()=>{
 assert.equal(requestMode(svc,null),'service');assert.equal(requestMode(null,host),'host');
 assert.equal(requestMode(svc,host),'combination');assert.equal(requestMode(null,null),null);
});
test('host must fully cover the service window for a combination (boundaries inclusive)',()=>{
 assert.equal(covers(host,svc),true);
 assert.equal(covers({...host,starts_at:svc.starts_at,ends_at:svc.ends_at},svc),true);
 assert.equal(covers({...host,ends_at:'2026-12-04T02:00:00Z'},svc),false);
 assert.equal(covers({...host,starts_at:'bad'},svc),false);
});
test('buildRequest validates ids, guests, remaining capacity and coverage',()=>{
 assert.deepEqual(buildRequest({service:svc,host:null,guests:2}),{serviceSlotId:sid,hostSlotId:null,guestCount:2});
 assert.deepEqual(buildRequest({service:null,host,guests:1}),{serviceSlotId:null,hostSlotId:hid,guestCount:1});
 assert.deepEqual(buildRequest({service:svc,host,guests:3}),{serviceSlotId:sid,hostSlotId:hid,guestCount:3});
 for(const bad of [{service:svc,host:null,guests:4},{service:svc,host:null,guests:0},{service:null,host,guests:21},{service:null,host:null,guests:1},
  {service:{...svc,service_slot_id:'x'},host:null,guests:1},{service:svc,host:{...host,ends_at:'2026-12-04T02:00:00Z'},guests:1},{service:svc,host:null,guests:1.5}])
  assert.equal(buildRequest(bad),null);
});
test('idempotency key matches the API pattern and is unique',()=>{
 const a=newIdempotencyKey(),b=newIdempotencyKey();
 assert.match(a,/^[A-Za-z0-9_-]{16,128}$/);assert.notEqual(a,b);
});
test('renders escaped bilingual lists with select buttons only for valid ids; times shown in JST',()=>{
 const s=renderServices([svc,{...svc,service_slot_id:'<x>'}],'ja');
 assert.equal((s.match(/data-service=/g)||[]).length,1);assert.doesNotMatch(s,/<b>|<x>/);assert.match(s,/残り 3/);assert.match(s,/文化・観光体験/);
 const h=renderHosts([host],{service:svc,lang:'en'});
 assert.match(h,/data-host="22222222/);assert.doesNotMatch(h,/<i>/);assert.match(h,/Covers the selected experience/);
 assert.match(renderServices([],'en'),/No experiences found/);assert.match(renderHosts([],{lang:'ja'}),/見つかりません/);
 assert.equal(formatSlot(svc,'en'),'Dec 4, 10:30 – 11:30 JST');
});
test('flow messages are fixed and never claim a confirmed booking',()=>{
 for(const c of ['requested','replayed','slot_unavailable','idempotency_key_reused','invalid','signed_out','forbidden','unavailable','disabled','select'])for(const l of ['ja','en']){
  const m=flowMessage(c,l);assert.ok(m.length>0);assert.doesNotMatch(m,/確定しました|booking (is )?confirmed[.!]/i);
 }
 assert.match(flowMessage('requested','ja'),/確定ではありません/);assert.equal(flowMessage('__proto__','en'),flowMessage('unavailable','en'));
});
test('account client: searches send validated filters; booking request sends JSON body and Idempotency-Key',async()=>{
 const seen=[];
 const c=createAccountClient({enabled:true,getToken:async()=>'t',fetcher:async(url,init)=>{seen.push([url,init]);
  if(url.includes('/v1/services'))return new Response(JSON.stringify({services:[svc]}));
  if(url.includes('/v1/matches'))return new Response(JSON.stringify({matches:[host]}));
  return new Response(JSON.stringify({id:sid,status:'requested',confirmed:false}),{status:201});}});
 assert.deepEqual(await c.searchServices({region:'fuji',category:'experience'}),{ok:true,services:[svc]});
 assert.match(seen[0][0],/\/v1\/services\?region=fuji&category=experience&limit=50$/);
 assert.deepEqual(await c.searchHosts({region:'fuji',language:'en',sport:''}),{ok:true,matches:[host]});
 assert.match(seen[1][0],/\/v1\/matches\?region=fuji&language=en&limit=50$/);
 assert.deepEqual(await c.searchHosts({region:'fu ji',language:'en'}),{ok:false,error:'invalid'});
 assert.deepEqual(await c.searchServices({region:'fuji',category:'tour'}),{ok:false,error:'invalid'});
 const body={serviceSlotId:sid,hostSlotId:null,guestCount:2};
 const r=await c.requestBooking(body,'key_0123456789abcdef');
 assert.deepEqual(r,{ok:true,booking:{id:sid,status:'requested',confirmed:false}});
 const [url,init]=seen.at(-1);
 assert.match(url,/\/v1\/bookings$/);assert.equal(init.method,'POST');assert.equal(init.body,JSON.stringify(body));
 assert.equal(init.headers['Content-Type'],'application/json');assert.equal(init.headers['Idempotency-Key'],'key_0123456789abcdef');
 assert.deepEqual(await c.requestBooking(body,'short'),{ok:false,error:'invalid'});
 const m=s=>createAccountClient({enabled:true,getToken:async()=>'t',fetcher:async()=>new Response('{}',{status:s})});
 assert.deepEqual(await m(409).requestBooking(body,'key_0123456789abcdef'),{ok:false,error:'slot_unavailable'});
 assert.deepEqual(await m(422).requestBooking(body,'key_0123456789abcdef'),{ok:false,error:'idempotency_key_reused'});
});
test('book page: live only on the dev Worker origin, mobile-friendly, links to My page',()=>{
 const html=readFileSync(new URL('../book.html',import.meta.url),'utf8');
 assert.match(html,/name="viewport" content="width=device-width,initial-scale=1"/);
 assert.match(html,/const live=liveOn\(location\.origin\)/);assert.match(html,/font-size:16px/);
 assert.match(html,/href="\.\/account\.html#my-page"/);assert.match(html,/newIdempotencyKey\(\)/);
 assert.doesNotMatch(html,/innerHTML=[^;]*(error|message)/);
 assert.match(readFileSync(new URL('../account.html',import.meta.url),'utf8'),/href="\.\/book\.html"/);
});
