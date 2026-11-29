// Single draft booking flow shared by AI itinerary and individual experience.
// All guide profiles and booking records are DEMO ONLY. Never mark guide as confirmed.
import {bookingQuote,COMMUNITY_GUIDES} from './booking-model.mjs';
export const GUIDE_STATES=['later','selected','none'];
export function availableGuides(areaId){return COMMUNITY_GUIDES.filter(g=>(g.areas||['fuji']).includes(areaId));}
export function makeDraft({areaId='fuji',mode='plan',experienceId=null,basePriceYen=0,guests=2,guideExpenseYen=0,tipYen=0}={}){
 if(!['plan','experience'].includes(mode))throw Error('Invalid booking mode');
 const draft={areaId,mode,experienceId,basePriceYen,guests,guideExpenseYen,tipYen,guideState:'later',guideId:null};
 quoteDraft(draft);return draft;
}
export function chooseGuide(draft,guideId){
 const available=availableGuides(draft.areaId);
 if(guideId==='later'||guideId===null)return {...draft,guideState:'later',guideId:null,guideExpenseYen:0,tipYen:0};
 if(guideId==='none')return {...draft,guideState:'none',guideId:null,guideExpenseYen:0,tipYen:0};
 if(!available.some(g=>g.id===guideId))throw Error('Guide unavailable in this area');
 return {...draft,guideState:'selected',guideId,guideExpenseYen:0,tipYen:0};
}
export function updateDraft(draft,patch={}){
 const next={...draft,...patch};
 if(next.guideState!=='selected'){next.guideExpenseYen=0;next.tipYen=0;}
 quoteDraft(next);return next;
}
export function quoteDraft(draft){
 if(!GUIDE_STATES.includes(draft.guideState))throw Error('Invalid guide state');
 if(draft.guideState==='selected'&&!availableGuides(draft.areaId).some(g=>g.id===draft.guideId))throw Error('Guide not available');
 return bookingQuote({kind:'experience',basePriceYen:draft.basePriceYen,guests:draft.guests,guideCostYen:draft.guideState==='selected'?draft.guideExpenseYen:0,tipYen:draft.guideState==='selected'?draft.tipYen:0});
}
export function demoRecord(draft,{date,id}={}){
 const q=quoteDraft(draft);
 return {id:id||'DEMO',date:date||'',...draft,...q,guideState:draft.guideState,guideId:draft.guideId,status:'demo_unpaid',bookingConfirmed:false,chargedYen:0,guidePaidYen:0,isDemo:true};
}
