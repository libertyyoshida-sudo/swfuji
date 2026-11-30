const base='https://swfuji-api-dev.libertyyoshida.workers.dev';
export async function loadCatalogRegions({fallback=[],fetcher=globalThis.fetch}={}){
 try{
  const items=[],seen=new Set();
  const signal=AbortSignal.timeout(5000);
  for(let offset=0;offset<=10000;offset+=100){
   const r=await fetcher(base+'/v1/regions?limit=100&offset='+offset,{signal,credentials:'omit'});
   if(!r.ok)throw Error('unavailable');
   const data=await r.json();
   if(!Array.isArray(data.items)||data.items.length>100)throw Error('invalid');
   for(const item of data.items){
    if(typeof item?.external_id!=='string'||!item.external_id||typeof item.name!=='string'||seen.has(item.external_id))throw Error('invalid');
    seen.add(item.external_id);items.push(item);
   }
   if(data.items.length<100){if(!items.length)throw Error('empty');return {source:'api',items};}
  }
  throw Error('pagination limit');
 }catch{return {source:'local',items:fallback};}
}
