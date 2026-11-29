import test from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
import {spawnSync} from 'node:child_process';
import {sportCandidates,sportsForArea,SPORTS,SPORT_LABELS} from '../src/sports.mjs';
import {COMMUNITY_GUIDES} from '../src/booking-model.mjs';
import {guidePortfolioForArea} from '../src/host-profiles.mjs';
import {availableGuides,chooseGuide,makeDraft} from '../src/plan-guide-booking.mjs';
import {makePlan} from '../src/logic.mjs';
test('Shizuoka adds cricket independently of Fuji cricket',()=>{
 const c=sportsForArea('shizuoka').find(s=>s.sport==='cricket');
 assert.ok(c);assert.equal(c.area,'shizuoka');assert.equal(c.verified,false);assert.equal(c.bookingStatus,'not_connected');
 assert.ok(c.mapQuery.includes('静岡県静岡市'));
});
test('Makinohara and Omaezaki surfing point to documented beaches in their own areas',()=>{
 for(const [area,place] of [['makinohara','静波'],['omaezaki','御前崎']]){
  const s=sportsForArea(area).find(x=>x.sport==='surfing');
  assert.ok(s,area);assert.ok(s.mapQuery.includes(place));assert.equal(s.area,area);assert.equal(s.indoor,false);
  assert.equal(s.bookingStatus,'not_connected');assert.equal(s.verified,false);assert.ok(s.source.startsWith('https://'));
 }
});
test('Fujieda surfing trip is explicitly in Makinohara, never at a fictional Fujieda beach',()=>{
 const s=sportsForArea('fujieda').find(x=>x.sport==='surfing');assert.ok(s);
 assert.equal(s.area,'fujieda');assert.equal(s.destinationArea,'makinohara');
 assert.ok(s.mapQuery.includes('牧之原市'));assert.ok(s.accessNote.includes('藤枝市内には海岸がありません'));
 assert.equal(s.bookingStatus,'not_connected');
});
test('surfing is selectable in AI planner and excluded for bad weather',()=>{
 assert.ok(SPORTS.includes('surfing'));assert.equal(SPORT_LABELS.surfing,'サーフィン');
 const list=sportsForArea('makinohara');
 const sunny=makePlan(list,[],{weather:'sunny',duration:'half',interests:['surfing'],travelMode:'driving',party:'solo'});
 assert.ok(sunny.stops.some(x=>x.spotId==='makinohara-surfing'));
 const wet=makePlan(list,[],{weather:'rainy',duration:'half',interests:['surfing'],travelMode:'driving',party:'solo'});
 assert.ok(wet.stops.every(x=>list.find(s=>s.id===x.spotId)?.indoor));
});
test('Kasshi has surfing as fifth skill, no assumed service region expansion or fabricated reviews',()=>{
 const k=COMMUNITY_GUIDES.find(g=>g.id==='g04');assert.ok(k.interests.includes('サーフィン'));
 assert.deepEqual(k.areas,['fuji','shizuoka']);
 assert.ok(availableGuides('shizuoka').some(g=>g.id==='g04'));
 assert.ok(!availableGuides('makinohara').some(g=>g.id==='g04'));
 assert.equal(guidePortfolioForArea('g04','shizuoka').sampleRating,null);
 assert.equal(chooseGuide(makeDraft({areaId:'shizuoka'}),'g04').guideState,'selected');
 const profile=guidePortfolioForArea('g04','fuji');
 assert.ok(profile.tagline.includes('surfing'));
});
test('each added sport retains non-bookable, no false partner promise',()=>{
 const ids=['shizuoka-cricket','makinohara-surfing','omaezaki-surfing','fujieda-surfing'];
 for(const id of ids){const s=sportCandidates.find(v=>v.id===id);assert.ok(s);assert.equal(s.isDemo,true);assert.equal(s.sourceKind,'facility_or_context_not_session');assert.equal(s.bookingStatus,'not_connected');assert.equal(s.verified,false);}
});
test('sports theme in traveler app includes surfing and presenter can filter Kasshi',()=>{
 const h=readFileSync(new URL('../index.html',import.meta.url),'utf8');
 assert.ok(h.includes("['surfing','🏄','サーフィン']"));
 const growth=readFileSync(new URL('../src/growth-app.mjs',import.meta.url),'utf8');
 assert.ok(growth.includes("'サーフィン'"));
 const match=h.match(/<script type="module">([\s\S]*?)<\/script>/);
 const result=spawnSync(process.execPath,['--check','--input-type=module'],{input:match?.[1]||'',encoding:'utf8'});
 assert.equal(result.status,0,result.stderr);
});
