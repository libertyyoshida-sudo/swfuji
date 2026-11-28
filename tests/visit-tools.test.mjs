import test from 'node:test';
import assert from 'node:assert/strict';
import {cameras,mapSearchPresets,buildFujiMapsSearch,getCameraById} from '../src/visit-tools.mjs';
test('official cameras link to HTTPS first-party pages (not scraped imagery)',()=>{
 assert.equal(cameras.length,4);
 for(const camera of cameras){const u=new URL(camera.url);assert.equal(u.protocol,'https:');assert.ok(['www.city.fuji.shizuoka.jp','www.pref.shizuoka.jp'].includes(u.hostname));assert.ok(!camera.imageUrl);}
 assert.ok(getCameraById('fuji-city'));assert.equal(getCameraById('missing'),null);
});
test('Google Maps search encodes arbitrary visitor query safely',()=>{
 const result=buildFujiMapsSearch('工場夜景 & cafe',{language:'ko'});
 const u=new URL(result);assert.equal(u.hostname,'www.google.com');assert.equal(u.pathname,'/maps/search/');
 assert.equal(u.searchParams.get('api'),'1');assert.equal(u.searchParams.get('hl'),'ko');
 assert.ok(u.searchParams.get('query').includes('工場夜景 & cafe'));assert.ok(u.searchParams.get('query').includes('富士市'));
});
test('invalid and empty queries are rejected; defaults are constrained',()=>{
 assert.equal(buildFujiMapsSearch('  '),null);
 assert.equal(buildFujiMapsSearch(null),null);
 assert.ok(buildFujiMapsSearch('寿司',{language:'xx'}).endsWith('hl=ja'));
 assert.ok(mapSearchPresets.some(x=>x.id==='food'));
});
