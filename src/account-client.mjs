// Provider-agnostic client for authenticated traveler APIs.
// Default off; account.html enables it only on the same-origin dev Worker (liveOn).
export const ACCOUNT_API_ENABLED=false;
const base='https://swfuji-api-dev.libertyyoshida.workers.dev';
const uuid=/^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i;
const errors={400:'invalid',401:'signed_out',403:'forbidden',404:'not_cancellable',409:'conflict'};
export function createAccountClient({enabled=ACCOUNT_API_ENABLED,getToken=async()=>null,fetcher=globalThis.fetch}={}){
 const call=async(path,method='GET',retry=true)=>{
  if(!enabled)return {ok:false,error:'disabled'};
  let token;try{token=await getToken();}catch{token=null;}
  if(typeof token!=='string'||!token)return {ok:false,error:'signed_out'};
  try{
   const r=await fetcher(base+path,{method,credentials:'omit',cache:'no-store',headers:{Authorization:'Bearer '+token},signal:AbortSignal.timeout(8000)});
   if(r.status===401&&retry)return call(path,method,false);
   if(!r.ok)return {ok:false,error:errors[r.status]||'unavailable'};
   return {ok:true,data:await r.json()};
  }catch{return {ok:false,error:'unavailable'};}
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
  }
 };
}
