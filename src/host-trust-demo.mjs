// MVP lifecycle: no actual bookings, identity checks, payouts, or review publication.
// Production identity-photo access requires BOTH an actual confirmed booking and a verified host.
import {TIP_CHOICES_YEN} from './booking-model.mjs';
export const FACE_PREVIEW_MODE='illustration_demo_only';
export const TIP_TIMING=['after_experience','on_site'];
export function hostFaceAccess({bookingConfirmed=false,hostIdentityVerified=false,hostPhotoConsent=false,selectedHostId=null,bookingHostId=null}={}){
 return Boolean(bookingConfirmed&&hostIdentityVerified&&hostPhotoConsent&&selectedHostId&&bookingHostId===selectedHostId);
}
export function makeExperienceDemo(booking){
 if(!booking||!booking.isDemo)throw Error('Only a saved demo booking may be simulated');
 return {...booking,demoStage:'completed_preview',bookingConfirmed:false,hostIdentityVerified:false,chargedYen:0,guidePaidYen:0};
}
export function canSubmitDemoReview(booking){
 return Boolean(booking?.isDemo&&booking?.demoStage==='completed_preview'&&booking.guideState==='selected'&&booking.guideId);
}
export function addReview(booking,{from,stars,comment=''}={}){
 if(!canSubmitDemoReview(booking))throw Error('Demo experience completion and selected host required');
 if(!['guest','host'].includes(from))throw Error('Invalid reviewer');
 if(!Number.isInteger(stars)||stars<1||stars>5)throw Error('Rating must be 1–5');
 if(typeof comment!=='string'||comment.length>300)throw Error('Review must be no more than 300 chars');
 const reviews=booking.demoReviews||{};
 if(reviews[from])throw Error('Already reviewed as this role');
 return {...booking,demoReviews:{...reviews,[from]:{stars,comment,submitted:true,isDemo:true}}};
}
export function addPostServiceTip(booking,{amountYen,timing='after_experience'}={}){
 if(!canSubmitDemoReview(booking))throw Error('Experience demo must be completed with a selected host');
 if(!TIP_TIMING.includes(timing))throw Error('Invalid tip timing');
 if(!TIP_CHOICES_YEN.includes(amountYen))throw Error('Invalid tip amount');
 if(booking.demoPostTip)throw Error('Post-service tip already recorded');
 // A guest may give zero; no obligation or host evaluation penalty should result.
 return {...booking,demoPostTip:{amountYen,timing,chargedYen:0,transferredYen:0,isDemo:true}};
}
export function postServiceSummary(booking){
 const q=booking||{};
 return {plannedYen:q.totalYen||0,additionalTipYen:q.demoPostTip?.amountYen||0,
 illustratedCombinedYen:(q.totalYen||0)+(q.demoPostTip?.amountYen||0),
 actuallyChargedYen:0,actuallyTransferredYen:0};
}
// No review aggregates or real-face image URL may be inferred from this demo state.
export function facePreview(booking){
 return Boolean(booking?.isDemo&&booking?.id&&booking?.date&&booking.guideState==='selected'&&booking.guideId);
}
