import test from 'node:test';
import assert from 'node:assert/strict';
import {createAccountClient,ACCOUNT_API_ENABLED} from '../src/account-client.mjs';
const id='11111111-1111-4111-8111-111111111111';
const ok=data=>new Response(JSON.stringify(data),{status:200});
test('account API is disabled by default and never calls network',async()=>{
 assert.equal(ACCOUNT_API_ENABLED,false);
 const c=createAccountClient({getToken:async()=>'t',fetcher:async()=>assert.fail('network')});
 assert.deepEqual(await c.register(),{ok:false,error:'disabled'});
 assert.deepEqual(await c.listBookings(),{ok:false,error:'disabled'});
});
test('bearer from injected provider only, no cookies, nothing persisted',async()=>{
 const seen=[];
 const store=globalThis.localStorage;globalThis.localStorage={setItem:()=>assert.fail('persisted')};
 try{
  const c=createAccountClient({enabled:true,getToken:async()=>'tok',fetcher:async(url,init)=>{seen.push([url,init]);return ok({id,status:'active'});}});
  assert.equal((await c.register()).ok,true);
  const [url,init]=seen[0];
  assert.match(url,/\/v1\/travelers\/me$/);assert.equal(init.method,'POST');assert.equal(init.credentials,'omit');
  assert.equal(init.headers.Authorization,'Bearer tok');assert.equal(init.body,undefined);
 }finally{globalThis.localStorage=store;}
});
test('no token means signed out without network',async()=>{
 const c=createAccountClient({enabled:true,getToken:async()=>null,fetcher:async()=>assert.fail('network')});
 assert.deepEqual(await c.listBookings(),{ok:false,error:'signed_out'});
});
test('list bookings validates limit and maps bookings',async()=>{
 const c=createAccountClient({enabled:true,getToken:async()=>'t',fetcher:async url=>{assert.match(url,/\/v1\/bookings\/me\?limit=5$/);return ok({bookings:[{id,status:'requested',events:[]}]});}});
 const r=await c.listBookings(5);assert.equal(r.ok,true);assert.equal(r.bookings[0].id,id);
 assert.deepEqual(await c.listBookings(101),{ok:false,error:'invalid'});
});
test('cancel requires uuid and maps errors without leaking details',async()=>{
 const codes={401:'signed_out',403:'forbidden',400:'invalid',404:'not_cancellable',503:'unavailable',500:'unavailable'};
 for(const [status,error] of Object.entries(codes)){
  const c=createAccountClient({enabled:true,getToken:async()=>'t',fetcher:async()=>new Response('{"error":"secret detail"}',{status:Number(status)})});
  assert.deepEqual(await c.cancelBooking(id),{ok:false,error});
 }
 const c=createAccountClient({enabled:true,getToken:async()=>'t',fetcher:async()=>{throw Error('offline')}});
 assert.deepEqual(await c.cancelBooking(id),{ok:false,error:'unavailable'});
 assert.deepEqual(await c.cancelBooking('../x'),{ok:false,error:'invalid'});
});
