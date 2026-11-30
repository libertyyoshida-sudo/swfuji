// Pure helpers for search + booking request (service only / host only / combination). Server re-validates everything.
const uuid=/^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i;
const L=l=>l==='en'?'en':'ja';
const esc=v=>String(v??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const t=x=>{const n=Date.parse(x);return Number.isFinite(n)?n:NaN;};
export const requestMode=(service,host)=>service&&host?'combination':service?'service':host?'host':null;
export const covers=(host,service)=>{const hs=t(host?.starts_at),he=t(host?.ends_at),ss=t(service?.starts_at),se=t(service?.ends_at);return [hs,he,ss,se].every(Number.isFinite)&&hs<=ss&&he>=se;};
export function buildRequest({service=null,host=null,guests}){
 if(!requestMode(service,host)||!Number.isInteger(guests)||guests<1||guests>20)return null;
 if(service&&(!uuid.test(String(service.service_slot_id))||(Number.isInteger(service.remaining)&&guests>service.remaining)))return null;
 if(host&&!uuid.test(String(host.host_slot_id)))return null;
 if(service&&host&&!covers(host,service))return null;
 return {serviceSlotId:service?service.service_slot_id:null,hostSlotId:host?host.host_slot_id:null,guestCount:guests};
}
export const newIdempotencyKey=()=>'req_'+globalThis.crypto.randomUUID().replaceAll('-','');
const parts=(ms,lang)=>Object.fromEntries(new Intl.DateTimeFormat(lang==='en'?'en-US':'ja-JP',{timeZone:'Asia/Tokyo',month:lang==='en'?'short':'numeric',day:'numeric',hour:'2-digit',minute:'2-digit',hourCycle:'h23'}).formatToParts(ms).map(p=>[p.type,p.value]));
export function formatSlot(slot,l){
 const lang=L(l),s=t(slot?.starts_at),e=t(slot?.ends_at);
 if(!Number.isFinite(s)||!Number.isFinite(e))return '-';
 const a=parts(s,lang),b=parts(e,lang);
 return lang==='en'?`${a.month} ${a.day}, ${a.hour}:${a.minute} – ${b.hour}:${b.minute} JST`:`${a.month}月${a.day}日 ${a.hour}:${a.minute}–${b.hour}:${b.minute} JST`;
}
const text={
 ja:{experience:'文化・観光体験',sport:'スポーツ体験',left:'残り',select:'選択',noSvc:'体験が見つかりません。条件を変えてください。',noHost:'ホストが見つかりません。条件を変えてください。',covers:'選択中の体験の時間をカバー',nocover:'選択中の体験の時間外'},
 en:{experience:'Culture & sightseeing',sport:'Sport',left:'left',select:'Select',noSvc:'No experiences found. Try other filters.',noHost:'No hosts found. Try other filters.',covers:'Covers the selected experience',nocover:'Outside the selected experience time'}
};
export function renderServices(list,l){
 const x=text[L(l)];
 if(!Array.isArray(list)||!list.length)return '<p>'+x.noSvc+'</p>';
 return '<ul class="results">'+list.map(s=>{
  const btn=uuid.test(String(s.service_slot_id))?'<button type="button" data-service="'+esc(s.service_slot_id)+'">'+x.select+'</button>':'';
  const left=L(l)==='ja'?x.left+' '+esc(s.remaining):esc(s.remaining)+' '+x.left;
  return '<li><strong>'+esc(s.title)+'</strong><span>'+(x[s.category]||'')+' · '+esc(formatSlot(s,l))+' · '+left+'</span>'+btn+'</li>';
 }).join('')+'</ul>';
}
export function renderHosts(list,{service=null,lang}={}){
 const x=text[L(lang)];
 if(!Array.isArray(list)||!list.length)return '<p>'+x.noHost+'</p>';
 return '<ul class="results">'+list.map(h=>{
  const btn=uuid.test(String(h.host_slot_id))?'<button type="button" data-host="'+esc(h.host_slot_id)+'">'+x.select+'</button>':'';
  const fit=service?' · '+(covers(h,service)?x.covers:x.nocover):'';
  return '<li><strong>'+esc(h.public_name)+'</strong><span>'+esc(formatSlot(h,lang))+fit+'</span>'+btn+'</li>';
 }).join('')+'</ul>';
}
const messages={
 ja:{requested:'予約申請を送信しました。確定ではありません。ホスト・事業者の承認をお待ちください。',replayed:'同じ申請はすでに送信済みです（確定ではありません）。',slot_unavailable:'この枠は申請できません（満席・重複・時間外など）。',idempotency_key_reused:'内容が変わったため、もう一度送信してください。',invalid:'選択内容または人数を確認してください（組合せはホストの時間内の体験のみ）。',signed_out:'ログインしてください。',forbidden:'この操作は許可されていません。',unavailable:'現在利用できません。時間をおいて再度お試しください。',disabled:'準備中です。現在は検索・申請できません。',select:'体験またはホストを選んでください。'},
 en:{requested:'Request sent. This is not a confirmed booking; please wait for approval.',replayed:'This request was already sent (not confirmed yet).',slot_unavailable:'This slot cannot be requested (full, duplicate or outside the time window).',idempotency_key_reused:'Your selection changed. Please send again.',invalid:'Check your selection and guests (combinations need a host covering the experience time).',signed_out:'Please sign in.',forbidden:'This action is not allowed.',unavailable:'Currently unavailable. Please try again later.',disabled:'In preparation. Search and requests are not available yet.',select:'Please select an experience or a host.'}
};
export const flowMessage=(code,l)=>{const m=messages[L(l)];return Object.hasOwn(m,code)?m[code]:m.unavailable;};
