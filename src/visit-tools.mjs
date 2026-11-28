// Link-out integrations only. Never proxy, reproduce or scrape camera imagery.
// Camera provider content remains under the provider's copyright and availability terms.
export const cameras = [
 {id:'fuji-city',name:'富士市役所・富士山ライブカメラ',region:'富士市',url:'https://www.city.fuji.shizuoka.jp/1005330000/p007780.html',description:'富士市役所からの富士山の定点画像。現在画像・過去の静止画を公式サイトで確認できます。',provider:'富士市'},
 {id:'shimizu',name:'清水からの富士山',region:'静岡市清水区',url:'https://www.pref.shizuoka.jp/fujisanview/shimizuko/index.html',description:'清水港側から富士山を望む公式定点カメラ。',provider:'静岡県'},
 {id:'fujinomiya',name:'富士宮からの富士山',region:'富士宮市',url:'https://www.pref.shizuoka.jp/fujisanview/fujinomiya/index.html',description:'富士宮市猪之頭からの富士山を望む公式定点カメラ。',provider:'静岡県'},
 {id:'gotenba',name:'御殿場からの富士山',region:'御殿場市',url:'https://www.pref.shizuoka.jp/fujisanview/gotenba/index.html',description:'御殿場市からの富士山を望む公式定点カメラ。',provider:'静岡県'}
];
export const mapSearchPresets = [
 {id:'food',name:'飲食店',query:'富士市 ランチ 飲食店'},
 {id:'yoshiwara',name:'吉原商店街グルメ',query:'吉原商店街 富士市 飲食店'},
 {id:'night',name:'工場夜景',query:'富士市 工場夜景 撮影スポット'},
 {id:'photo',name:'写真スポット',query:'富士市 写真スポット'},
 {id:'ebike',name:'E-バイク・自転車',query:'富士市 レンタサイクル E-BIKE'},
 {id:'culture',name:'文化・史跡',query:'富士市 かぐや姫 古墳 博物館'},
 {id:'rain',name:'雨の日',query:'富士市 雨の日 屋内 観光'}
];
export function buildFujiMapsSearch(keyword, {area='富士市',language='ja'}={}) {
 if (typeof keyword!=='string'||!keyword.trim()) return null;
 const cleaned=keyword.replace(/[\\u0000-\\u001F\\u007F]/g,' ').trim().slice(0,160);
 if(!cleaned)return null;
 const place=String(area||'富士市').trim().slice(0,64);
 const lang=/^(ja|en|ko|zh-CN|zh-TW)$/.test(language)?language:'ja';
 const query=(cleaned+' '+place+' 静岡県 日本').trim();
 return 'https://www.google.com/maps/search/?api=1&query='+encodeURIComponent(query)+'&hl='+encodeURIComponent(lang);
}
export function getCameraById(id){return cameras.find(c=>c.id===id)||null}
