import test from 'node:test';import assert from 'node:assert/strict';import {makePlan,rankSpots,calculateTotal,validDate} from '../src/logic.mjs';
const spots=[{id:'night',tags:['night'],indoor:false},{id:'indoor1',tags:['factory'],indoor:true},{id:'indoor2',tags:['scent'],indoor:true},{id:'port',tags:['port'],indoor:false}];const r={interests:['night'],weather:'sunny',duration:'day',party:'couple'};
test('興味一致が優先',()=>assert.equal(rankSpots(spots,r)[0].id,'night'));
test('雨天では屋内のみ',()=>assert.ok(makePlan(spots,[],{...r,weather:'rainy'}).stops.every(s=>s.spotId.startsWith('indoor'))));
test('半日は2件',()=>assert.equal(makePlan(spots,[],{...r,duration:'half'}).stops.length,2));
test('金額は単価×人数',()=>assert.equal(calculateTotal(4400,2),8800));
test('不正人数拒否',()=>assert.throws(()=>calculateTotal(4400,0)));
test('日付検証',()=>{assert.equal(validDate('2026-12-06'),true);assert.equal(validDate('2026-02-30'),false)})
test('日付検証はタイムゾーン非依存',()=>{for(const d of ['2026-01-01','2026-12-31','2028-02-29'])assert.equal(validDate(d),true,d);for(const d of ['2027-02-29','2026-13-01','2026-00-10','2026-1-1',''])assert.equal(validDate(d),false,d)})
