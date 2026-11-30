import test from 'node:test';
import assert from 'node:assert/strict';
import {loadCatalogRegions} from '../src/catalog-client.mjs';
test('reads remote regions with bounded pagination',async()=>{
 const result=await loadCatalogRegions({fallback:[],fetcher:async url=>{assert.match(url,/\/v1\/regions\?limit=100&offset=0/);return new Response(JSON.stringify({items:[{external_id:'pref-22',name:'静岡県'}]}));}});
 assert.equal(result.source,'api');assert.equal(result.items[0].external_id,'pref-22');
});
test('offline or malformed response preserves local data',async()=>{
 const fallback=[{external_id:'local',name:'Local'}];
 for(const fetcher of [async()=>{throw Error('offline')},async()=>new Response('{}'),async()=>new Response('',{status:503})]){
 assert.deepEqual(await loadCatalogRegions({fallback,fetcher}),{source:'local',items:fallback});
 }
});
