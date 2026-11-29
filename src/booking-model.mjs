// Demo economics: all displayed prices are illustrative, no charge or payout takes place.
// Traveler pays an intermediary booking fee; merchants and community hosts pay no platform fee.
export const BOOKING_FEE_RATE=0.10;
export const MIN_SERVICE_FEE_YEN=1000;
export const COMMUNITY_MATCH_FEE_YEN=MIN_SERVICE_FEE_YEN;
export const TIP_CHOICES_YEN=[0,300,500,1000,2000];
export const FREE_FEATURES=[
'観光・飲食店・写真スポット・定点カメラの閲覧',
'基本的な旅程案内・Googleマップ検索',
'地域ガイド候補のプロフィールと対応言語の閲覧',
'SNS投稿文作成・口コミリンク'
];
export function money(n){if(!Number.isInteger(n)||n<0)throw Error('Invalid amount');return n;}
export function bookingQuote({kind='experience',basePriceYen=0,guideCostYen=0,guests=1,tipYen=0}={}){
 money(basePriceYen); money(guideCostYen); money(tipYen);
 if(!Number.isInteger(guests)||guests<1||guests>20)throw Error('Invalid guests');
 if(!['experience','community'].includes(kind))throw Error('Invalid kind');
 if(!TIP_CHOICES_YEN.includes(tipYen))throw Error('Invalid tip choice');
 const travelerCostYen=kind==='community'?0:basePriceYen*guests;
 const hostCostYen=kind==='community'?0:guideCostYen;
 const subtotal=travelerCostYen+hostCostYen;
 const bookingFee=Math.max(MIN_SERVICE_FEE_YEN,Math.round(subtotal*BOOKING_FEE_RATE));
 return {kind,travelerCostYen,hostCostYen,subtotal,bookingFee,tipYen,totalYen:subtotal+bookingFee+tipYen,
   platformRevenueYen:bookingFee,guideTipYen:tipYen,status:'demo_unpaid',isDemo:true};
}
export function bookingFeeRevenue(quotes){
 if(!Array.isArray(quotes))throw Error('Invalid quotes');
 return quotes.reduce((sum,q)=>sum+(q?.platformRevenueYen||0),0);
}
export function demoBookingRecord(quote){return {...quote,chargedYen:0,guidePaidYen:0,bookingConfirmed:false,status:'demo_unpaid',isDemo:true}}
export const COMMUNITY_GUIDES=[
{id:'g01',name:'Haruka（デモ）',languages:['英語','日本語'],interests:['商店街','食文化','会話練習'],area:'吉原',availability:'週末・応相談',bio:'地域の商店街を一緒に歩きながら、英語で交流したい大学生という設定。',hostType:'language_exchange',ageVerified:false},
{id:'g02',name:'Minjun（デモ）',languages:['韓国語','日本語','英語'],interests:['写真','工場夜景','会話練習'],area:'田子の浦',availability:'夕方・応相談',bio:'韓国語・日本語で景色や写真を楽しむ地域交流ホストという設定。',hostType:'language_exchange',ageVerified:false},
{id:'g03',name:'Lin（デモ）',languages:['中国語','日本語'],interests:['かぐや姫','古墳','歴史'],area:'原田',availability:'日中・応相談',bio:'地元の文化・歴史を説明しながら外国語会話の練習をしたいホストという設定。',hostType:'language_exchange',ageVerified:false},
{id:'g04',name:'カッシー（デモ）',languages:['日本語'],interests:['コンディショニング','クリケット','サッカー','水泳','サーフィン','スポーツ交流'],area:'富士市・静岡市',areas:['fuji','shizuoka'],availability:'日時・受入条件は未確認',bio:'コンディショニング、クリケット、サッカー、水泳、サーフィンを一緒に楽しむスポーツ交流ホストの掲載候補。言語・資格・参加受付は未確認。',hostType:'sports_exchange',ageVerified:false,hostIdentityVerified:false,bookingStatus:'not_connected'}
];
export function matchGuides(guides,{language='',interest='',area=''}={}){
 return [...guides].map(g=>({guide:g,score:(language&&g.languages.includes(language)?4:0)+(interest&&g.interests.includes(interest)?3:0)+(area&&g.area===area?2:0)})).sort((a,b)=>b.score-a.score||a.guide.id.localeCompare(b.guide.id));
}
