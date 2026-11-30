import test from 'node:test';
import assert from 'node:assert/strict';
import {adminSections,adminPreview} from '../src/system-admin.mjs';
test('all management areas are preview only',()=>{
 assert.equal(adminSections.length,7);
 assert.ok(adminSections.every(x=>x.enabled===false));
 const html=adminPreview();
 assert.match(html,/未認証/);
 assert.match(html,/disabled/);
 assert.doesNotMatch(html,/<form|type="password"/);
});
