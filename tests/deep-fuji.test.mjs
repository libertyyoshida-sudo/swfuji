import test from 'node:test';import assert from 'node:assert/strict';import {deepSpots,pickFood,mapsDirectionsUrl,mapsSearchUrl} from '../src/deep-fuji.mjs';
test('Deep Fuji has art, spirituality, factory, Fuji',()=>{for(const c of ['art','spiritual','factory','fuji'])assert.ok(deepSpots.some(s=>s.tags.includes(c)));});
test('Deep spots have safety notes and source',()=>{for(const s of deepSpots){assert.ok(s.accessNote.length>8);assert.ok(s.source.startsWith('https://'));assert.ok(s.mapQuery)}});
test('Google Maps links escape Japanese and query delimiters',()=>{const u=mapsSearchUrl('田子の浦港 & 富士市');assert.ok(u.startsWith('https://www.google.com/maps/search/?api=1&query='));assert.ok(u.includes('%26'))});
test('Google Maps multi-stop routes & mode',()=>{const u=mapsDirectionsUrl(['A','B','C'],'transit');assert.ok(u.includes('origin=A'));assert.ok(u.includes('destination=C'));assert.ok(u.includes('waypoints=B'));assert.ok(u.includes('travelmode=transit'))});
test('Route with one stop is not produced',()=>assert.equal(mapsDirectionsUrl(['A']),null));
test('Cuisine preference and budget are advisory',()=>{const x=pickFood(2000,'seafood');assert.equal(x.maxYen,2000);assert.ok(x.option.tags.includes('seafood'));assert.equal(x.verifiedPrice,false)});
test('Reject invalid food budget',()=>assert.throws(()=>pickFood(-1,'local')));
