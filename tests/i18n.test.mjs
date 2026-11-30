import test from 'node:test';import assert from 'node:assert/strict';import {supportedLocales,resolveLocale,translateText,shareCaption} from '../src/i18n.mjs';
test('12 language options',()=>assert.deepEqual(supportedLocales,['ja','en','ko','zh-CN','zh-TW','bn','id','ms','my','si','ta','fil']));
test('browser locale normalization',()=>{assert.equal(resolveLocale('en-US'),'en');assert.equal(resolveLocale('ko-KR'),'ko');assert.equal(resolveLocale('zh-Hant-TW'),'zh-TW');assert.equal(resolveLocale('zh-CN'),'zh-CN');assert.equal(resolveLocale('fr-FR'),'ja')});
test('translated booking notice remains unambiguous',()=>{const s='これは操作確認用で、実際の予約ではありません。';for(const l of supportedLocales)assert.notEqual(translateText(s,l).trim(),'')});
test('no accidental replacement of Latin outputs',()=>{assert.equal(translateText('ホームへ','en'),'Back home');assert.equal(translateText('田子の浦港の景色','en'),'Tagonoura Port Views')});
test('social caption localized',()=>{for(const l of supportedLocales){const v=shareCaption(l);assert.ok(v.length>25);assert.ok(v.includes('#'))}});
