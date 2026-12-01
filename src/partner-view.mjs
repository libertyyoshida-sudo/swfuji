// Pure, escaped, bilingual views for partner.html. Status shown as returned by the server; nothing is decided client-side.
import {formatSlot} from './booking-flow.mjs';
const L=l=>l==='en'?'en':'ja';
const esc=v=>String(v??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const uuid=/^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i;
const id=v=>uuid.test(String(v))?esc(v):'';
const when=(x,l)=>formatSlot({starts_at:x?.startsAt,ends_at:x?.endsAt},L(l));
export function toJstIso(v){
 if(typeof v!=='string'||!/^\d{4}-\d{2}-\d{2}T\d{2}:\d{2}$/.test(v))return null;
 return v+':00+09:00';
}
const T={
 ja:{requested:'申請中',accepted:'承認済み',declined:'拒否',cancelled:'キャンセル済み',draft:'下書き',published:'公開中',suspended:'公開停止',archived:'アーカイブ',open:'受付中',closed:'締切',
  pending:'審査中',approved:'承認済み',submitted:'審査中',rejected:'差し戻し',
  combination:'体験＋ホスト',service:'体験のみ',host:'ホストのみ',guests:'人数',accept:'承認',decline:'拒否',waitOperator:'事業者の承認待ち',waitHost:'ホストの承認待ち',
  asOperator:'事業者として',asHost:'ホストとして',noRequests:'申請はありません。',noServices:'サービスはまだありません。',noSlots:'枠はまだありません。',
  edit:'編集',slots:'枠',publish:'公開',suspend:'公開停止',archive:'アーカイブ',close:'締切にする',reopen:'受付再開',capacity:'定員変更',booked:'確定済み',pendingN:'未対応の申請',experience:'文化・観光',sport:'スポーツ'},
 en:{requested:'Requested',accepted:'Accepted',declined:'Declined',cancelled:'Cancelled',draft:'Draft',published:'Published',suspended:'Suspended',archived:'Archived',open:'Open',closed:'Closed',
  pending:'Under review',approved:'Approved',submitted:'Under review',rejected:'Returned',
  combination:'Experience + host',service:'Experience only',host:'Host only',guests:'Guests',accept:'Accept',decline:'Decline',waitOperator:'Waiting for the operator',waitHost:'Waiting for the host',
  asOperator:'as operator',asHost:'as host',noRequests:'No requests.',noServices:'No services yet.',noSlots:'No slots yet.',
  edit:'Edit',slots:'Slots',publish:'Publish',suspend:'Suspend',archive:'Archive',close:'Close',reopen:'Reopen',capacity:'Change capacity',booked:'Booked',pendingN:'Open requests',experience:'Culture & sightseeing',sport:'Sport'}
};
export const statusLabel=(s,l)=>Object.hasOwn(T[L(l)],s)?T[L(l)][s]:esc(s);
export function renderRequests(list,l){
 const x=T[L(l)];
 if(!Array.isArray(list)||!list.length)return '<p>'+x.noRequests+'</p>';
 return '<ul class="results">'+list.map(r=>{
  const mode=r.service&&r.hostSlot?'combination':r.service?'service':'host';
  const parts=[r.service?esc(r.service.title)+' ('+esc(when(r.service,l))+')':'',r.hostSlot?esc(r.hostSlot.hostName)+' ('+esc(when(r.hostSlot,l))+')':''].filter(Boolean).join(' + ');
  const waits=r.status==='requested'?[r.service&&!r.approvals?.operator?x.waitOperator:'',r.hostSlot&&!r.approvals?.host?x.waitHost:''].filter(Boolean).join(' · '):'';
  const mine=r.status==='requested'?(r.myParties||[]).filter(p=>['operator','host'].includes(p)&&!r.approvals?.[p]):[];
  const btns=mine.map(p=>'<span class="party">'+(p==='operator'?x.asOperator:x.asHost)+'</span>'+['accepted','declined'].map(d=>'<button type="button" data-decide="'+id(r.id)+'" data-party="'+p+'" data-decision="'+d+'">'+(d==='accepted'?x.accept:x.decline)+'</button>').join('')).join('');
  return '<li><strong>'+x[mode]+' · '+statusLabel(r.status,l)+'</strong><span>'+parts+' · '+x.guests+' '+esc(r.guestCount)+(waits?' · '+waits:'')+'</span>'+btns+'</li>';
 }).join('')+'</ul>';
}
export function renderServices(list,l){
 const x=T[L(l)];
 if(!Array.isArray(list)||!list.length)return '<p>'+x.noServices+'</p>';
 return '<ul class="results">'+list.map(s=>{
  const k=id(s.id);if(!k)return '';
  const b=(attr,label)=>'<button type="button" '+attr+'="'+k+'">'+label+'</button>';
  const acts=s.status==='archived'?'':b('data-edit',x.edit)+b('data-slots',x.slots)+(s.status!=='published'?b('data-publish',x.publish):b('data-suspend',x.suspend))+b('data-archive',x.archive);
  return '<li><strong>'+esc(s.title)+'</strong><span>'+statusLabel(s.status,l)+' · '+(x[s.category]||'')+' · '+esc(s.region)+' · '+esc((s.languages||[]).join(', '))+'</span>'+acts+'</li>';
 }).join('')+'</ul>';
}
export function renderSlots(list,l){
 const x=T[L(l)];
 if(!Array.isArray(list)||!list.length)return '<p>'+x.noSlots+'</p>';
 return '<ul class="results">'+list.map(s=>{
  const k=id(s.id);if(!k)return '';
  return '<li><strong>'+esc(when(s,l))+'</strong><span>'+statusLabel(s.status,l)+' · '+esc(s.acceptedGuests)+'/'+esc(s.capacity)+' · '+x.pendingN+' '+esc(s.pendingRequests)+'</span>'
   +'<button type="button" data-slot-status="'+(s.status==='open'?'closed':'open')+'" data-slot="'+k+'">'+(s.status==='open'?x.close:x.reopen)+'</button><button type="button" data-slot-capacity="'+k+'">'+x.capacity+'</button></li>';
 }).join('')+'</ul>';
}
export function renderHostSlots(list,l){
 const x=T[L(l)];
 if(!Array.isArray(list)||!list.length)return '<p>'+x.noSlots+'</p>';
 return '<ul class="results">'+list.map(s=>{
  const k=id(s.id);if(!k)return '';
  return '<li><strong>'+esc(when(s,l))+'</strong><span>'+statusLabel(s.status,l)+(s.booked?' · '+x.booked:'')+' · '+x.pendingN+' '+esc(s.pendingRequests)+'</span>'+(s.status==='open'?'<button type="button" data-close-host="'+k+'">'+x.close+'</button>':'')+'</li>';
 }).join('')+'</ul>';
}
const M={
 ja:{saved:'保存しました。',capacity_exceeded:'定員を超えるため承認・変更できません。',conflict:'現在の状態では実行できません（重複・状態の不一致など）。',not_found:'対象が見つかりません。',forbidden:'権限がありません（審査承認後に利用できます）。',invalid:'入力内容を確認してください。',signed_out:'ログインしてください。',unavailable:'現在利用できません。時間をおいて再度お試しください。',disabled:'準備中です。開発環境でのみ利用できます。'},
 en:{saved:'Saved.',capacity_exceeded:'This would exceed capacity.',conflict:'Not possible in the current state (duplicate or state mismatch).',not_found:'Not found.',forbidden:'Not allowed (available after approval).',invalid:'Please check your input.',signed_out:'Please sign in.',unavailable:'Currently unavailable. Please try again later.',disabled:'In preparation. Available on the development site only.'}
};
export const partnerMessage=(code,l)=>{const m=M[L(l)];return Object.hasOwn(m,code)?m[code]:m.unavailable;};
