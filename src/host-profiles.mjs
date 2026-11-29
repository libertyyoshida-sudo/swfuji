import {COMMUNITY_GUIDES} from './booking-model.mjs';
// Fictional portfolio examples, never real booking records, verified reviews or averages.
// Production values must be calculated from completed, authenticated bookings only.
export const DEMO_HOST_PORTFOLIOS={
 g01:{character:'🌸',tagline:'Food and friendly conversation',style:'Walking / food / casual language exchange',history:[{title:'Yoshiwara shopping street food walk',dateLabel:'Sample itinerary A',duration:'90 min'},{title:'Local café and Japanese language exchange',dateLabel:'Sample itinerary B',duration:'60 min'}],sampleCompleted:12,sampleRating:4.8,sampleReviewCount:9,sampleQuotes:['Friendly conversation and hidden local food.','Fun to discover places beyond the main attractions.']},
 g02:{character:'📷',tagline:'Pictures, port views and Korean conversation',style:'Photography / port / relaxed city discovery',history:[{title:'Tagonoura harbor photo walk',dateLabel:'Sample itinerary A',duration:'75 min'},{title:'Industrial nightscape photo route',dateLabel:'Sample itinerary B',duration:'120 min'}],sampleCompleted:8,sampleRating:4.9,sampleReviewCount:6,sampleQuotes:['Helped me find interesting local photo angles.','Enjoyed exchanging languages while walking.']},
 g03:{character:'📚',tagline:'Local legends and history stories',style:'Historical walk / myths / culture exchange',history:[{title:'Kaguya-hime heritage discovery',dateLabel:'Sample itinerary A',duration:'80 min'},{title:'Ancient tombs and local history',dateLabel:'Sample itinerary B',duration:'90 min'}],sampleCompleted:15,sampleRating:4.7,sampleReviewCount:11,sampleQuotes:['Interesting explanations about the town’s history.','A very different way to experience the area.']}
};
export function guidePortfolio(id){
 const guide=COMMUNITY_GUIDES.find(g=>g.id===id);
 const sample=DEMO_HOST_PORTFOLIOS[id];
 if(!guide||!sample)return null;
 return {guide,...sample,isDemo:true,reviewVerified:false,completedVerified:false};
}
export function guidePortfolioForArea(id,areaId){
 if(areaId!=='fuji')return null;
 return guidePortfolio(id);
}
