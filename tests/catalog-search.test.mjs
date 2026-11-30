import test from 'node:test';
import assert from 'node:assert/strict';
import {searchDestinations,setCatalogRegions} from '../src/area-search.mjs';
test('remote names augment known IDs only',()=>{
 const original=searchDestinations('静岡県')[0];
 assert.ok(original);
 setCatalogRegions([{external_id:original.id,name:'Unique remote alias'},{external_id:'unknown',name:'Unknown remote alias'}]);
 assert.equal(searchDestinations('Unique remote alias')[0].id,original.id);
 assert.equal(searchDestinations('Unknown remote alias').length,0);
 assert.ok(searchDestinations('静岡県').length);
 setCatalogRegions([]);
 assert.equal(searchDestinations('Unique remote alias').length,0);
});
