import test from 'node:test';import assert from 'node:assert/strict';import {readFileSync} from 'node:fs';import {spawnSync} from 'node:child_process';
import {countries,countryByCode,countryIdeas,worldArea,worldAreaId,isWorldArea,worldSearchSpots,worldGroups,deepIdeas} from '../src/world.mjs';
import {areas,areaById,resolveArea,getAreaSpots,areaSearch,areaLabel} from '../src/regions.mjs';
import {makePlan} from '../src/logic.mjs';
test('country and territory index covers continents and priority deep-tourism countries',()=>{
 assert.ok(countries.length>=240);
 assert.equal(new Set(countries.map(x=>x.code)).size,countries.length);
 for(const code of ['BD','ID','MY','GH','MA','KE','RW','ZA','BR','AR','CO','PE','CL','UY','US','JP','AU']) assert.ok(countryByCode(code),code);
 assert.equal(worldGroups().reduce((n,g)=>n+g.items.length,0),countries.length);
 for(const region of ['Asia','Africa','South America','Oceania','Europe']) assert.ok(worldGroups().some(g=>g.region===region));
});
test('world routes are stable and preserve all Japan municipalities/prefectures',()=>{
 assert.equal(areas.length,27);assert.equal(resolveArea('fuji'),'fuji');assert.equal(resolveArea('pref-hokkaido'),'pref-hokkaido');
 for(const code of ['BD','ID','MY','ZA','PE','JP']){const id=worldAreaId(code);assert.ok(isWorldArea(id));assert.equal(resolveArea(id),id);assert.equal(areaById(id).countryEn,countryByCode(code).en);assert.ok(areaSearch(areaById(id),'markets').includes(countryByCode(code).en));assert.ok(!areaSearch(areaById(id),'markets').includes('静岡県'));}
 assert.equal(resolveArea('world-zz'),'fuji');
 assert.equal(isWorldArea('world-bd-unknown'),false);
});
test('deep destinations represent real places as map search ideas not tour promises',()=>{
 for(const code of ['BD','ID','MY','GH','MA','KE','RW','ZA','BR','AR','CO','PE','CL','UY']){
 const places=countryIdeas(code);assert.ok(places.length>0,code);
 for(const p of places){const a=worldArea(p.id);assert.ok(a);assert.equal(a.contentLevel,'search_only');assert.equal(resolveArea(p.id),p.id);assert.ok(a.en.length>2);assert.ok(getAreaSpots(p.id).length===(['BD','ID','MY','MM','LK','PH'].includes(code)?4:3));}
 }
 assert.ok(countryIdeas('BD').some(p=>p.en==='Sreemangal'));
});
test('all countries generate safe search candidates with localized text and map scope',()=>{
 for(const c of countries){for(const lang of ['ja','en','ko','zh-CN','zh-TW']){const id=worldAreaId(c.code),spots=worldSearchSpots(id,lang);assert.equal(spots.length,['BD','ID','MY','MM','LK','PH'].includes(c.code)?4:3,c.code);for(const s of spots){assert.equal(s.area,id);assert.ok(s.mapQuery.includes(c.en),c.code);assert.equal(s.bookingStatus,'not_connected');assert.equal(s.verified,false);assert.equal(s.isSearchIdea,true);}assert.ok(spots.some(s=>s.indoor));}}
});
test('rainy world search plan avoids outdoors',()=>{const s=getAreaSpots('world-bd-sylhet');const plan=makePlan(s,[],{interests:['nature'],weather:'rainy',duration:'half',party:'solo',travelMode:'walking'});assert.ok(plan.stops.length);assert.ok(plan.stops.every(x=>s.find(v=>v.id===x.spotId).indoor))});
test('front end includes country chooser and overseas-deep-area choices',()=>{const h=readFileSync(new URL('../index.html',import.meta.url),'utf8');for(const k of ['id="world-country-pick"','function worldChooser()','worldAreaId(','isWorldArea(','worldSearchSpots(','data-world-search','data-world-japan','countryIdeas('])assert.ok(h.includes(k),k);const m=h.match(/<script type="module">([\s\S]*?)<\/script>/);const z=spawnSync(process.execPath,['--check','--input-type=module'],{input:m?.[1]||'',encoding:'utf8'});assert.equal(z.status,0,z.stderr)});
