// Startup Weekend MVP pricing assumptions. Traveler pays; local partners do not.
// Demo-only: no checkout, billing, entitlement verification or payment provider is connected.
export const TRIP_PASS_YEN=980;
export const OFFER={
id:'premium-trip-pass',
name:'旅のプレミアムパス（1旅行・デモ）',
priceYen:TRIP_PASS_YEN,
currency:'JPY',
billing:'one_time',
isDemo:true
};
export const FREE_FEATURES=[
'富士市の観光情報・口コミへのリンク',
'基本の旅程提案とGoogleマップ検索',
'富士山定点カメラ、写真スポット検索',
'Instagram・YouTube用投稿文コピー'
];
export const PREMIUM_FEATURES=[
'興味・食予算・天候に合わせた詳細旅程（今後AI連携）',
'写真映え時間帯と雨天代替案の提案（将来機能）',
'自分の旅行プランの保存・共有（将来機能）',
'言語別ローカル体験解説と旅程調整（将来機能）'
];
export function travelerRevenue(purchases,unitPrice=TRIP_PASS_YEN){
if(!Number.isInteger(purchases)||purchases<0)throw Error('Invalid purchases');
if(!Number.isInteger(unitPrice)||unitPrice<0)throw Error('Invalid unit price');
return purchases*unitPrice;
}
export function demoPassRecord(){
return {offerId:OFFER.id,amountYen:0,displayPriceYen:OFFER.priceYen,status:'demo_unpaid',isDemo:true};
}
