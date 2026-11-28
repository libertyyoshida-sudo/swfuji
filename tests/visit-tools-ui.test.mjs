import test from 'node:test';import assert from 'node:assert/strict';import {readFileSync} from 'node:fs';
const html=readFileSync(new URL('../index.html',import.meta.url),'utf8');
test('camera and map UI wired into header, home and renderer',()=>{for(const x of ['tools:toolsPage',"['tools','🗻 ライブ・地図']",'function toolsPage()','cameras.map(','mapSearchPresets.map(','data-page="tools"'])assert.ok(html.includes(x),x)});
test('live camera links stay provider-controlled, without frame embeds',()=>{assert.ok(html.includes('公式カメラを開く'));assert.ok(!html.includes('<iframe'))});
test('map search submitted by explicit user interaction',()=>{for(const x of ['map-search-form','buildFujiMapsSearch(keyword','data-map-preset','window.open(url'])assert.ok(html.includes(x),x)});
