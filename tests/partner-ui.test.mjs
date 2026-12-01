import test from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
import {createPartnerClient} from '../src/partner-client.mjs';
import {toJstIso,statusLabel,renderRequests,renderServices,renderSlots,renderHostSlots,partnerMessage} from '../src/partner-view.mjs';
const id='11111111-1111-4111-8111-111111111111',id2='22222222-2222-4222-8222-222222222222';
const recorder=(status=200,data={ok:true})=>{const seen=[];return {seen,fetcher:async(url,init)=>{seen.push([url,init]);return new Response(JSON.stringify(data),{status});}};};
test('client is disabled by default and needs a token',async()=>{
 assert.deepEqual(await createPartnerClient().me(),{ok:false,error:'disabled'});
 assert.deepEqual(await createPartnerClient({enabled:true,getToken:async()=>null}).me(),{ok:false,error:'signed_out'});
});
test('client maps every operation to the partner API with Bearer token and JSON bodies',async()=>{
 const r=recorder();const c=createPartnerClient({enabled:true,getToken:async()=>'tok',fetcher:r.fetcher});
 await c.me();await c.applyOperator('Tea');await c.applyHost({publicName:'G',regions:['fuji'],languages:['en'],sports:[]});
 await c.listServices(id);await c.saveService(id,null,{region:'fuji',title:'T',category:'experience',languages:['en']});await c.saveService(id,id2,{region:'fuji',title:'T',category:'experience',languages:['en']});
 await c.setServiceStatus(id2,'published');await c.listSlots(id2);await c.addSlot(id2,{startsAt:'2026-12-10T10:00:00+09:00',endsAt:'2026-12-10T11:00:00+09:00',capacity:5});
 await c.updateSlot(id2,{status:'closed'});await c.listHostSlots();await c.addHostSlot({startsAt:'2026-12-10T10:00:00+09:00',endsAt:'2026-12-10T12:00:00+09:00'});await c.closeHostSlot(id2);
 await c.listRequests();await c.decide(id2,'operator','accepted');
 const calls=r.seen.map(([u,i])=>i.method+' '+u.replace(/^https:\/\/[^/]+/,''));
 assert.deepEqual(calls,['GET /v1/partner/me','POST /v1/partner/organizations','POST /v1/partner/host-profile',
  'GET /v1/partner/organizations/'+id+'/services','POST /v1/partner/organizations/'+id+'/services','POST /v1/partner/services/'+id2,
  'POST /v1/partner/services/'+id2+'/status','GET /v1/partner/services/'+id2+'/slots','POST /v1/partner/services/'+id2+'/slots',
  'POST /v1/partner/service-slots/'+id2,'GET /v1/partner/host-slots','POST /v1/partner/host-slots','POST /v1/partner/host-slots/'+id2+'/close',
  'GET /v1/partner/requests','POST /v1/partner/requests/'+id2+'/decision']);
 for(const [,i] of r.seen){assert.equal(i.headers.Authorization,'Bearer tok');assert.equal(i.credentials,'omit');if(i.method==='POST'&&i.body)assert.equal(i.headers['Content-Type'],'application/json');}
 assert.equal(r.seen.at(-1)[1].body,JSON.stringify({party:'operator',decision:'accepted'}));
});
test('client rejects bad ids locally and maps API errors to fixed codes',async()=>{
 const c=createPartnerClient({enabled:true,getToken:async()=>'t',fetcher:async()=>{throw Error('no call');}});
 assert.deepEqual(await c.listServices('x'),{ok:false,error:'invalid'});assert.deepEqual(await c.decide(id,'admin','accepted'),{ok:false,error:'invalid'});
 for(const [status,body,code] of [[409,{error:'capacity_exceeded'},'capacity_exceeded'],[409,{error:'conflict'},'conflict'],[404,{error:'not_found'},'not_found'],[403,{},'forbidden'],[503,{},'unavailable'],[400,{error:'<script>'},'invalid']]){
  const k=createPartnerClient({enabled:true,getToken:async()=>'t',fetcher:async()=>new Response(JSON.stringify(body),{status})});
  assert.deepEqual(await k.me(),{ok:false,error:code});
 }
});
test('datetime-local input is interpreted as JST with an explicit offset',()=>{
 assert.equal(toJstIso('2026-12-10T09:30'),'2026-12-10T09:30:00+09:00');
 for(const bad of ['','2026-12-10','2026-12-10 09:30','<x>'])assert.equal(toJstIso(bad),null);
});
test('views escape content, are bilingual, and only offer decisions the actor can still make',()=>{
 const reqs=[{id,status:'requested',guestCount:2,service:{slotId:id2,title:'Tea <b>',startsAt:'2026-12-10T01:00:00Z',endsAt:'2026-12-10T02:00:00Z'},hostSlot:{slotId:id2,startsAt:'2026-12-10T00:30:00Z',endsAt:'2026-12-10T03:00:00Z',hostName:'Guide <i>'},approvals:{operator:'accepted',host:null},myParties:['operator','host']},
  {id:id2,status:'accepted',guestCount:1,service:null,hostSlot:{slotId:id,startsAt:'2026-12-11T01:00:00Z',endsAt:'2026-12-11T02:00:00Z',hostName:'G'},approvals:{operator:null,host:'accepted'},myParties:['host']}];
 const ja=renderRequests(reqs,'ja');
 assert.doesNotMatch(ja,/<b>|<i>/);assert.match(ja,/体験＋ホスト/);assert.match(ja,/10:00/);
 assert.equal((ja.match(/data-decide=/g)||[]).length,2);assert.match(ja,/data-party="host"/);assert.doesNotMatch(ja,/data-party="operator"/);
 assert.match(renderRequests(reqs,'en'),/Waiting for the host/);assert.match(renderRequests([],'en'),/No requests/);
 assert.equal(statusLabel('requested','ja'),'申請中');assert.equal(statusLabel('accepted','en'),'Accepted');
 const sv=renderServices([{id,title:'A&B',status:'draft',category:'experience',languages:['en'],region:'fuji'}],'en');
 assert.match(sv,/A&amp;B/);assert.match(sv,/data-publish=/);assert.match(sv,/Draft/);
 assert.match(renderSlots([{id,startsAt:'2026-12-10T01:00:00Z',endsAt:'2026-12-10T02:00:00Z',capacity:5,acceptedGuests:2,pendingRequests:1,status:'open'}],'ja'),/2\/5/);
 assert.match(renderHostSlots([{id,startsAt:'2026-12-10T01:00:00Z',endsAt:'2026-12-10T02:00:00Z',status:'open',booked:false,pendingRequests:0}],'en'),/data-close-host=/);
 for(const c of ['saved','capacity_exceeded','conflict','not_found','forbidden','invalid','signed_out','unavailable','disabled'])for(const l of ['ja','en'])assert.ok(partnerMessage(c,l).length>0);
 assert.equal(partnerMessage('__proto__','en'),partnerMessage('unavailable','en'));
});
test('partner page: live only on dev Worker, mobile viewport, 16px inputs, no innerHTML from messages; Growth Studio links it',()=>{
 const html=readFileSync(new URL('../partner.html',import.meta.url),'utf8');
 assert.match(html,/name="viewport" content="width=device-width,initial-scale=1"/);assert.match(html,/const live=liveOn\(location\.origin\)/);
 assert.match(html,/font-size:16px/);assert.doesNotMatch(html,/innerHTML=[^;]*(error|message|partnerMessage)/);
 assert.match(html,/datetime-local/);assert.match(html,/JST/);
 assert.match(readFileSync(new URL('../src/growth-app.mjs',import.meta.url),'utf8'),/\.\/partner\.html/);
 assert.match(readFileSync(new URL('../account.html',import.meta.url),'utf8'),/\.\/partner\.html/);
});
