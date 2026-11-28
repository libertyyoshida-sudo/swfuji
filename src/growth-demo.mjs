// Deterministic and explicitly fictional MVP data. No real visitors, reviews, bookings, payments or social posts.
// Nationality/age are voluntarily reported in the *future design*, not inferred from visits.
export const sampleMerchants=[
{id:'m-factory',name:'紙と香りワークショップ（仮）',category:'ものづくり',topic:'factory',price:3500,commissionRate:0.12},
{id:'m-yoshiwara',name:'吉原まち歩きガイド（仮）',category:'歴史・食',topic:'culture',price:4200,commissionRate:0.12},
{id:'m-cycling',name:'港と工場のE-BIKEツアー（仮）',category:'サイクル',topic:'cycle',price:6800,commissionRate:0.12},
{id:'m-night',name:'工場夜景フォトツアー（仮）',category:'撮影',topic:'photo',price:5500,commissionRate:0.12},
{id:'m-heritage',name:'かぐや姫・古墳ガイド（仮）',category:'文化',topic:'culture',price:3800,commissionRate:0.12}
];
export const sampleCohorts=[
{country:'韓国',age:'18–29',source:'Instagram',interest:'photo',merchantId:'m-night',visits:740,plans:219,clicks:97,bookings:18},
{country:'韓国',age:'30–44',source:'YouTube',interest:'factory',merchantId:'m-factory',visits:610,plans:188,clicks:81,bookings:16},
{country:'台湾',age:'30–44',source:'Instagram',interest:'cycle',merchantId:'m-cycling',visits:520,plans:154,clicks:62,bookings:12},
{country:'台湾',age:'45+',source:'YouTube',interest:'culture',merchantId:'m-heritage',visits:310,plans:92,clicks:45,bookings:9},
{country:'香港',age:'18–29',source:'Instagram',interest:'photo',merchantId:'m-night',visits:390,plans:139,clicks:71,bookings:13},
{country:'香港',age:'30–44',source:'Google Maps',interest:'food',merchantId:'m-yoshiwara',visits:340,plans:95,clicks:51,bookings:10},
{country:'中国',age:'30–44',source:'SNS・その他',interest:'culture',merchantId:'m-heritage',visits:390,plans:112,clicks:44,bookings:8},
{country:'アメリカ',age:'18–29',source:'YouTube',interest:'factory',merchantId:'m-factory',visits:460,plans:141,clicks:71,bookings:15},
{country:'アメリカ',age:'45+',source:'Google Maps',interest:'culture',merchantId:'m-yoshiwara',visits:310,plans:79,clicks:34,bookings:8},
{country:'タイ',age:'18–29',source:'Instagram',interest:'photo',merchantId:'m-night',visits:540,plans:158,clicks:82,bookings:17},
{country:'オーストラリア',age:'30–44',source:'YouTube',interest:'cycle',merchantId:'m-cycling',visits:270,plans:85,clicks:39,bookings:7},
{country:'ドイツ',age:'30–44',source:'ブログ・紹介',interest:'culture',merchantId:'m-yoshiwara',visits:185,plans:59,clicks:23,bookings:5}
];
export const successPatterns=[
{id:'mitoyo',label:'父母ヶ浜（香川・三豊）',method:'誰でも撮りたくなる構図＋撮影条件の案内＋SNS拡散',fuji:'富士山夢の大橋だけに頼らず、工場夜景・港・雁堤で撮影構図と時間帯を案内',evidence:'2016年約5,500人→2022年約51.2万人（総入込客数。外国人だけの数字ではない）',source:'https://www.mitoyo-kanko.com/notice2023/'},
{id:'ine',label:'伊根の舟屋（京都・伊根）',method:'生活文化を短い映像で伝える＋海外向け発信＋地元受入',fuji:'製紙・工場・港・吉原商店街の日常を「人のストーリー」として紹介',evidence:'2019年約35万人、2023年約37万人（町全体の観光客数）',source:'https://www.jnto.go.jp/projects/regional-support/casestudy/3905.html'},
{id:'saga',label:'祐徳稲荷・佐賀',method:'国・地域別に響く映像・物語＋ロケ地体験＋多言語受入',fuji:'韓国向け工場夜景、台湾向け文化・食などを仮説として分けてA/B検証',evidence:'佐賀県のタイ人観光客2013年370人→2019年10,290人（県全体）',source:'https://www.mofa.go.jp/mofaj/gaiko/local/pagew_000001_00852.html'}
];
export const platforms=['Instagram','YouTube','Google Maps','SNS・その他','ブログ・紹介'];
export const countries=['韓国','台湾','香港','中国','アメリカ','タイ','オーストラリア','ドイツ'];
export const themes={photo:'写真・工場夜景',factory:'工場・ものづくり',cycle:'E-バイク',culture:'文化・歴史',food:'グルメ'};
export function summarize(rows,filter={}){
 const items=rows.filter(r=>(!filter.country||filter.country==='all'||r.country===filter.country)&&(!filter.source||filter.source==='all'||r.source===filter.source)&&(!filter.merchantId||filter.merchantId==='all'||r.merchantId===filter.merchantId));
 const total=(key)=>items.reduce((n,r)=>n+r[key],0);
 const visits=total('visits'),plans=total('plans'),clicks=total('clicks'),bookings=total('bookings');
 const amount=items.reduce((n,r)=>n+r.bookings*(sampleMerchants.find(m=>m.id===r.merchantId)?.price||0),0);
 return {visits,plans,clicks,bookings,amount,planRate:visits?plans/visits:0,bookingRate:visits?bookings/visits:0,rows:items};
}
export function breakdown(rows,key){const groups=new Map();for(const row of rows){const k=row[key];const old=groups.get(k)||{name:k,visits:0,bookings:0,plans:0};old.visits+=row.visits;old.bookings+=row.bookings;old.plans+=row.plans;groups.set(k,old)}return [...groups.values()].sort((a,b)=>b.visits-a.visits)}
export function utmLink({merchantId,platform='Instagram',campaign='fuji-deep-story'}={}){
 if(!sampleMerchants.some(m=>m.id===merchantId))throw Error('Unknown merchant');
 const source=platform==='Instagram'?'instagram':platform==='YouTube'?'youtube':'other';
 const u=new URL('https://libertyyoshida-sudo.github.io/swfuji/');
 u.searchParams.set('utm_source',source);u.searchParams.set('utm_medium','social');u.searchParams.set('utm_campaign',String(campaign).slice(0,64));u.searchParams.set('utm_content',merchantId);
 return u.toString();
}
export function demoCaption(merchant,platform='Instagram',language='en'){
 if(!merchant)throw Error('Unknown merchant');
 const name=merchant.name.replace('（仮）','');
 const jp='富士山だけじゃない富士市へ！ '+name+' で、まだ知らない日本の体験を。 🗻✨\n\n#富士市 #VisitFuji #HiddenJapan';
 const en='Discover another side of Fuji City! Try '+name+' and see the local Japan beyond Mt. Fuji. 🏭✨\n\n#FujiCity #VisitFuji #HiddenJapan';
 const ko='후지산 너머, 후지시의 특별한 체험! '+name+' 🏭✨\n\n#후지시 #일본여행';
 const zhCN='探索富士市不一样的一面！'+name+'，发现富士山之外的地方文化。 🏭✨\\n\\n#富士市 #日本旅行';
 const zhTW='探索富士市不一樣的一面！'+name+'，發現富士山之外的在地文化。 🏭✨\\n\\n#富士市 #日本旅行';
 return (language==='ja'?jp:language==='ko'?ko:language==='zh-CN'?zhCN:language==='zh-TW'?zhTW:en)+(platform==='YouTube'?'\n\n[Short video: 15–30 sec story + venue introduction]':'');
}
export function sampleEvent(kind,merchantId='m-factory'){
 if(!['visit','plan','click','booking','post_prepared'].includes(kind))throw Error('Invalid event kind');
 if(!sampleMerchants.some(m=>m.id===merchantId))throw Error('Invalid merchant');
 return {kind,merchantId,isDemo:true,at:'MVP-DEMO'};
}
