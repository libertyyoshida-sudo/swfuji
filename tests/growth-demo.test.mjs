import test from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
import {spawnSync} from 'node:child_process';
import {sampleMerchants,sampleCohorts,successPatterns,summarize,breakdown,utmLink,demoCaption,sampleEvent} from '../src/growth-demo.mjs';

test('growth UI module parses',()=>{const code=readFileSync(new URL('../src/growth-app.mjs',import.meta.url),'utf8');const p=spawnSync(process.execPath,['--check','--input-type=module'],{input:code,encoding:'utf8'});assert.equal(p.status,0,p.stderr)});
test('cohort totals and conversion never imply bookings are confirmed',()=>{const m=summarize(sampleCohorts);assert.ok(m.visits>m.plans&&m.plans>m.clicks&&m.clicks>m.bookings);assert.ok(m.bookingRate>0&&m.bookingRate<1);assert.ok(m.amount>0)});
test('country filter works and totals reconcile',()=>{const all=summarize(sampleCohorts),k=summarize(sampleCohorts,{country:'韓国'});assert.equal(k.rows.length,2);assert.ok(k.visits<all.visits);const countries=breakdown(sampleCohorts,'country');assert.equal(countries.reduce((n,x)=>n+x.visits,0),all.visits)});
test('merchant segmentation and UTM preserve all identity labels',()=>{const id=sampleMerchants[0].id;const subset=summarize(sampleCohorts,{merchantId:id});assert.ok(subset.rows.length);const u=new URL(utmLink({merchantId:id,platform:'YouTube',campaign:'rainy-fuji'}));assert.equal(u.searchParams.get('utm_source'),'youtube');assert.equal(u.searchParams.get('utm_medium'),'social');assert.equal(u.searchParams.get('utm_campaign'),'rainy-fuji');assert.equal(u.searchParams.get('utm_content'),id)});
test('unrecognized merchant cannot enter generated track links or events',()=>{assert.throws(()=>utmLink({merchantId:'missing'}));assert.throws(()=>sampleEvent('booking','missing'))});
test('social captions and demo-only local events',()=>{for(const l of ['ja','en','ko'])assert.ok(demoCaption(sampleMerchants[0],'Instagram',l).length>35);assert.equal(sampleEvent('booking').isDemo,true);assert.equal(sampleEvent('post_prepared').isDemo,true)});
test('success case source and data provenance',()=>{assert.equal(successPatterns.length,3);for(const p of successPatterns)assert.ok(p.source.startsWith('https://'));for(const r of sampleCohorts){assert.ok(!('email' in r));assert.ok(!('name' in r));assert.ok(!('ip' in r))}});
test('growth entrypoint is linked by traveler app',()=>{const page=readFileSync(new URL('../index.html',import.meta.url),'utf8');const growth=readFileSync(new URL('../growth.html',import.meta.url),'utf8');assert.ok(page.includes('./growth.html'));assert.ok(growth.includes('./src/growth-app.mjs'));assert.ok(growth.includes('全数値は架空のデモデータ'))});
