import test from 'node:test';
import assert from 'node:assert/strict';
import {worldSearchSpots,countryIdeas} from '../src/world.mjs';
import {supportedLocales} from '../src/i18n.mjs';
test('six Asian countries have distinct local search ideas',()=>{
 for(const [code,query] of Object.entries({BD:'cricket',ID:'surfing',MY:'badminton',MM:'chinlone',LK:'cricket',PH:'basketball'})){
 const rows=worldSearchSpots('world-'+code.toLowerCase(),'en');
 assert.ok(rows.some(r=>r.mapQuery.includes(query)));
 assert.ok(rows.every(r=>!r.verified&&r.isSearchIdea));
 assert.ok(countryIdeas(code).length);
 }
});
test('Asian language choices exist',()=>{for(const l of ['bn','id','ms','my','si','ta','fil'])assert.ok(supportedLocales.includes(l));});

import {resolveLocale,translateText} from '../src/i18n.mjs';
test('new languages survive locale resolution and translate navigation',()=>{for(const l of ['bn','id','ms','my','si','ta','fil']){assert.equal(resolveLocale(l),l);assert.notEqual(translateText('ホーム',l),'ホーム');}});
