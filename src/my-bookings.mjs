const labels={
 ja:{requested:'申請中',accepted:'承認済み',declined:'拒否',cancelled:'キャンセル済み',unknown:'状態不明'},
 en:{requested:'Requested',accepted:'Accepted',declined:'Declined',cancelled:'Cancelled',unknown:'Unknown status'}
};
const errors={
 ja:{disabled:'マイページは準備中です。現在はログイン・予約できません。',signed_out:'ログインしてください。',forbidden:'このページを表示する権限がありません。',invalid:'リクエストが正しくありません。',not_cancellable:'この予約は取り消せません（申請中のみ取消可能）。',unavailable:'現在利用できません。時間をおいて再度お試しください。'},
 en:{disabled:'My page is in preparation. Sign-in and booking are not available yet.',signed_out:'Please sign in.',forbidden:'You do not have access to this page.',invalid:'The request is invalid.',not_cancellable:'This booking cannot be cancelled (only requested bookings can be cancelled).',unavailable:'Currently unavailable. Please try again later.'}
};
const text={
 ja:{empty:'予約申請はありません。',guests:'人数',created:'申請日時',history:'状態履歴',cancel:'申請を取り消す',note:'申請の時点では予約は確定していません。状態はサーバーの記録のみを表示します。'},
 en:{empty:'No booking requests.',guests:'Guests',created:'Requested at',history:'Status history',cancel:'Cancel request',note:'A request is not a confirmed booking. Status reflects server records only.'}
};
const lang=l=>l==='en'?'en':'ja';
const esc=v=>String(v??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const uuid=/^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i;
export function statusLabel(status,l){const t=labels[lang(l)];return Object.hasOwn(t,status)&&status!=='unknown'?t[status]:t.unknown;}
export function errorMessage(code,l){const t=errors[lang(l)];return Object.hasOwn(t,code)?t[code]:t.unavailable;}
export function renderBookings(result,l){
 const L=lang(l),t=text[L];
 if(!result?.ok)return '<p role="alert">'+esc(errorMessage(result?.error,L))+'</p>';
 if(!result.bookings.length)return '<p>'+t.empty+'</p>';
 return '<p>'+t.note+'</p><ul class="bookings">'+result.bookings.map(b=>{
  const events=(Array.isArray(b.events)?b.events:[]).map(e=>'<li>'+esc(statusLabel(e?.status,L))+' — <time>'+esc(e?.occurred_at)+'</time></li>').join('');
  const cancel=b.status==='requested'&&uuid.test(String(b.id))?'<button type="button" data-cancel="'+esc(b.id)+'">'+t.cancel+'</button>':'';
  return '<li><strong>'+esc(statusLabel(b.status,L))+'</strong> · '+t.guests+': '+esc(b.guest_count)+' · '+t.created+': <time>'+esc(b.created_at)+'</time><details><summary>'+t.history+'</summary><ol>'+events+'</ol></details>'+cancel+'</li>';
 }).join('')+'</ul>';
}
