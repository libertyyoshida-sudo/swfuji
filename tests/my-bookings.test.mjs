import test from 'node:test';
import assert from 'node:assert/strict';
import {statusLabel,errorMessage,renderBookings} from '../src/my-bookings.mjs';
const id='11111111-1111-4111-8111-111111111111';
test('server statuses map to fixed ja/en labels; unknown is never treated as confirmed',()=>{
 assert.equal(statusLabel('requested','ja'),'申請中');assert.equal(statusLabel('accepted','ja'),'承認済み');
 assert.equal(statusLabel('declined','ja'),'拒否');assert.equal(statusLabel('cancelled','ja'),'キャンセル済み');
 assert.equal(statusLabel('requested','en'),'Requested');assert.equal(statusLabel('cancelled','en'),'Cancelled');
 assert.equal(statusLabel('confirmed','ja'),'状態不明');assert.equal(statusLabel('<x>','en'),'Unknown status');
});
test('error codes map to safe bilingual messages',()=>{
 for(const code of ['disabled','signed_out','forbidden','invalid','not_cancellable','unavailable','other'])for(const lang of ['ja','en']){
  const m=errorMessage(code,lang);assert.ok(m.length>0);assert.doesNotMatch(m,/secret|stack|sql/i);
 }
 assert.match(errorMessage('disabled','ja'),/準備中/);
});
test('renders escaped list with history, cancel only for requested',()=>{
 const html=renderBookings({ok:true,bookings:[
  {id,status:'requested',guest_count:2,created_at:'2026-12-01T00:00:00Z',events:[{status:'requested',occurred_at:'2026-12-01T00:00:00Z'}]},
  {id:id.replace('1111-4','2222-4'),status:'accepted',guest_count:1,created_at:'t',events:[{status:'requested',occurred_at:'a'},{status:'accepted',occurred_at:'b'}]},
  {id:'<img src=x>',status:'<script>',guest_count:'<b>',events:[{status:'<i>',occurred_at:'<u>'}]}
 ]},'ja');
 assert.equal((html.match(/data-cancel=/g)||[]).length,1);
 assert.match(html,/data-cancel="11111111-1111-4111-8111-111111111111"/);
 assert.match(html,/申請中/);assert.match(html,/承認済み/);assert.doesNotMatch(html,/<script>|<img|<b>|<i>|<u>/);
 assert.doesNotMatch(html,/予約確定/);
});
test('empty and error states',()=>{
 assert.match(renderBookings({ok:true,bookings:[]},'en'),/No booking requests/);
 assert.match(renderBookings({ok:false,error:'unavailable'},'en'),/role="alert"/);
 assert.doesNotMatch(renderBookings({ok:false,error:'disabled'},'ja'),/data-cancel/);
});
