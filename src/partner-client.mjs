// Client for the operator/host partner API. Default off; partner.html enables it only on the dev Worker origin (liveOn).
const base='https://swfuji-api-dev.libertyyoshida.workers.dev/v1/partner';
const uuid=/^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i;
const known=['invalid','forbidden','not_found','conflict','capacity_exceeded'];
const byStatus={400:'invalid',401:'signed_out',403:'forbidden',404:'not_found',409:'conflict'};
export function createPartnerClient({enabled=false,getToken=async()=>null,fetcher=globalThis.fetch}={}){
 const call=async(path,method='GET',body,retry=true)=>{
  if(!enabled)return {ok:false,error:'disabled'};
  let token;try{token=await getToken();}catch{token=null;}
  if(typeof token!=='string'||!token)return {ok:false,error:'signed_out'};
  try{
   const headers={Authorization:'Bearer '+token};if(body!==undefined)headers['Content-Type']='application/json';
   const r=await fetcher(base+path,{method,credentials:'omit',cache:'no-store',headers,body:body===undefined?undefined:JSON.stringify(body),signal:AbortSignal.timeout(10000)});
   if(r.status===401&&retry)return call(path,method,body,false);
   const data=await r.json().catch(()=>null);
   if(!r.ok)return {ok:false,error:known.includes(data?.error)?data.error:byStatus[r.status]||'unavailable'};
   return data&&typeof data==='object'?{ok:true,data}:{ok:false,error:'unavailable'};
  }catch{return {ok:false,error:'unavailable'};}
 };
 const withId=(id,fn)=>uuid.test(String(id))?fn():Promise.resolve({ok:false,error:'invalid'});
 return {
  me:()=>call('/me'),
  applyOperator:name=>call('/organizations','POST',{name}),
  applyHost:p=>call('/host-profile','POST',p),
  listServices:org=>withId(org,()=>call('/organizations/'+org+'/services')),
  saveService:(org,svc,p)=>svc?withId(svc,()=>call('/services/'+svc,'POST',p)):withId(org,()=>call('/organizations/'+org+'/services','POST',p)),
  setServiceStatus:(svc,status)=>withId(svc,()=>call('/services/'+svc+'/status','POST',{status})),
  listSlots:svc=>withId(svc,()=>call('/services/'+svc+'/slots')),
  addSlot:(svc,p)=>withId(svc,()=>call('/services/'+svc+'/slots','POST',p)),
  updateSlot:(slot,p)=>withId(slot,()=>call('/service-slots/'+slot,'POST',p)),
  listHostSlots:()=>call('/host-slots'),
  addHostSlot:p=>call('/host-slots','POST',p),
  closeHostSlot:slot=>withId(slot,()=>call('/host-slots/'+slot+'/close','POST')),
  listRequests:()=>call('/requests'),
  decide:(id,party,decision)=>['operator','host'].includes(party)&&['accepted','declined'].includes(decision)?withId(id,()=>call('/requests/'+id+'/decision','POST',{party,decision})):Promise.resolve({ok:false,error:'invalid'})
 };
}
