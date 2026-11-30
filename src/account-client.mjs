// Provider-agnostic client for authenticated traveler APIs.
// Default off; pages enable it only on the same-origin dev Worker (liveOn).
export const ACCOUNT_API_ENABLED=false;
const base='https://swfuji-api-dev.libertyyoshida.workers.dev';
const uuid=/^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i;
const safe=/^[a-zA-Z0-9_-]{1,100}$/;
const errors={400:'invalid',401:'signed_out',403:'forbidden',404:'not_cancellable',409:'conflict'};
export function createAccountClient({enabled=ACCOUNT_API_ENABLED,getToken=async()=>null,fetcher=globalThis.fetch}={}){
 const call=async(path,method='GET',{body,headers={},map={}}={},retry=true)=>{
  if(!enabled)return {ok:false,error:'disabled'};
  let token;try{token=await getToken();}catch{token=null;}
  if(typeof token!=='string'||!token)return {ok:false,error:'signed_out'};
  try{
   const r=await fetcher(base+path,{method,credentials:'omit',cache:'no-store',headers:{...headers,Authorization:'Bearer '+token},body,signal:AbortSignal.timeout(8000)});
   if(r.status===401&&retry)return call(path,method,{body,headers,map},false);
   if(!r.ok)return {ok:false,error:map[r.status]||errors[r.status]||'unavailable'};
   return {ok:true,data:await r.json()};
  }catch{return {ok:false,error:'unavailable'};}
 };
 const query=(filters,required,optional)=>{
  const q=new URLSearchParams();
  for(const k of required){const v=filters?.[k];if(typeof v!=='string'||!safe.test(v))return null;q.set(k,v);}
  for(const k of optional){const v=filters?.[k];if(v===undefined||v===null||v==='')continue;if(typeof v!=='string'||!safe.test(v))return null;q.set(k,v);}
  q.set('limit','50');return q.toString();
 };
 return {
  register:async()=>{const r=await call('/v1/travelers/me','POST');return r.ok?{ok:true,traveler:r.data}:r;},
  listBookings:async(limit=20)=>{
   if(!Number.isInteger(limit)||limit<1||limit>100)return {ok:false,error:'invalid'};
   const r=await call('/v1/bookings/me?limit='+limit);
   if(!r.ok)return r;
   return Array.isArray(r.data?.bookings)?{ok:true,bookings:r.data.bookings}:{ok:false,error:'unavailable'};
  },
  cancelBooking:async id=>{
   if(!uuid.test(String(id)))return {ok:false,error:'invalid'};
   const r=await call('/v1/bookings/'+id+'/cancel','POST');return r.ok?{ok:true,booking:r.data}:r;
  },
  searchServices:async f=>{
   if(f?.category&&!['experience','sport'].includes(f.category))return {ok:false,error:'invalid'};
   const q=query(f,['region'],['category','sport']);if(!q)return {ok:false,error:'invalid'};
   const r=await call('/v1/services?'+q);if(!r.ok)return r;
   return Array.isArray(r.data?.services)?{ok:true,services:r.data.services}:{ok:false,error:'unavailable'};
  },
  searchHosts:async f=>{
   const q=query(f,['region','language'],['sport']);if(!q)return {ok:false,error:'invalid'};
   const r=await call('/v1/matches?'+q);if(!r.ok)return r;
   return Array.isArray(r.data?.matches)?{ok:true,matches:r.data.matches}:{ok:false,error:'unavailable'};
  },
  requestBooking:async(body,key)=>{
   if(!/^[A-Za-z0-9_-]{16,128}$/.test(String(key))||!body||(body.serviceSlotId===null&&body.hostSlotId===null))return {ok:false,error:'invalid'};
   const r=await call('/v1/bookings','POST',{body:JSON.stringify(body),headers:{'Content-Type':'application/json','Idempotency-Key':key},map:{409:'slot_unavailable',422:'idempotency_key_reused'}});
   return r.ok?{ok:true,booking:r.data}:r;
  }
 };
}
