// Multi-region MVP editorial catalog (2026-11). All locations are candidate recommendations,
// NOT contracted experiences; booking/price/availability are unverified. Use official source links.
// Area IDs are stable and deliberately separate from the display names/localizations.
export const areas=[
{id:'fuji',name:'富士市',en:'Fuji City',ko:'후지시',zhCN:'富士市',zhTW:'富士市',icon:'🏭',slogan:'富士山の向こうに、工場・港・文化の旅。',hook:'工場夜景・かぐや姫・吉原・紙のまち',hero:'🏭 🌃 ⚓',keywords:['factory','night','photo','food'],featured:'富士山が見えない日も、おもしろい。'},
{id:'fujinomiya',name:'富士宮市',en:'Fujinomiya',ko:'후지노미야시',zhCN:'富士宫市',zhTW:'富士宮市',icon:'💧',slogan:'山の恵みを、滝と湧水と食で味わう。',hook:'白糸の滝・田貫湖・浅間大社・朝霧',hero:'💧 🏞️ ⛩️',keywords:['nature','photo','spiritual','food'],featured:'富士山を登らず、麓の物語へ。'},
{id:'susono',name:'裾野市',en:'Susono',ko:'스소노시',zhCN:'裾野市',zhTW:'裾野市',icon:'🌳',slogan:'滝と森、静かな富士山信仰を歩く。',hook:'五竜の滝・須山浅間神社・森と丘',hero:'🌳 ⛩️ 🌊',keywords:['nature','mountain','spiritual','photo'],featured:'知らなかった裾野に出会う。'},
{id:'oyama',name:'小山町',en:'Oyama Town',ko:'오야마정',zhCN:'小山町',zhTW:'小山町',icon:'⛰️',slogan:'峠の歴史と、金太郎の里をめぐる。',hook:'誓いの丘・足柄峠・須走浅間神社',hero:'⛰️ 🔔 📜',keywords:['mountain','photo','spiritual','history'],featured:'通り過ぎていた町が、目的地になる。'},
{id:'shizuoka',name:'静岡市',en:'Shizuoka City',ko:'시즈오카시',zhCN:'静冈市',zhTW:'靜岡市',icon:'🍵',slogan:'茶・港・古代の暮らし、奥の山へ。',hook:'用宗・登呂・オクシズ・三保',hero:'🍵 ⚓ 🏺',keywords:['food','history','nature','photo'],featured:'有名観光の、その先へ。'}
];
const entry=(area,id,title,emoji,category,tags,indoor,minutes,description,mapQuery,source,note)=>({
 id:area+'-'+id,area,title,emoji,art:category==='food'?'food':category==='history'?'street':category==='nature'?'scent':'port',
 category,tags,indoor,familyFriendly:true,durationMinutes:minutes,description,mapQuery,source,
 accessNote:note,verified:false,bookingStatus:'not_connected'
});
export const regionSpots=[
entry('fujinomiya','shiraito','白糸ノ滝','💧','nature',['nature','photo'],false,65,'岩肌から湧き出る白い滝。富士山麓の水の恵みを感じる。','白糸ノ滝 静岡県富士宮市','https://www.city.fujinomiya.lg.jp/documents/2632/visuf8000001qlm4.pdf','遊歩道の通行と最新のアクセス・駐車条件を事前確認。'),
entry('fujinomiya','tanuki','田貫湖・湖畔さんぽ','🏞️','nature',['nature','mountain','photo','cycle'],false,75,'朝霧高原の湖。富士山を眺めながら湖畔を散策する。','田貫湖 静岡県富士宮市','https://www.city.fujinomiya.lg.jp/kanko/kanko/meisho/index.html','湖畔の歩行者と自転車の安全に注意。天候で富士山は見えない場合あり。'),
entry('fujinomiya','sengen','富士山本宮浅間大社と湧玉池','⛩️','spiritual',['spiritual','history','photo'],false,60,'富士山信仰と湧水を巡る、まちなか文化散策。','富士山本宮浅間大社 静岡県富士宮市宮町','https://www.city.fujinomiya.lg.jp/1015150000/p001608.html','参拝・撮影マナーを守り、祭事や拝観の可否を確認。'),
entry('fujinomiya','jinba','陣馬の滝','🌿','nature',['nature','photo'],false,50,'猪之頭にある湧水の滝。里山の静けさと水辺を楽しむ。','陣馬の滝 静岡県富士宮市猪之頭','https://www.city.fujinomiya.lg.jp/kanko/kanko/meisho/index.html','増水・滑りやすい岩場に注意。安全な遊歩道から見学。'),
entry('fujinomiya','heritage','静岡県富士山世界遺産センター','🏛️','history',['history','spiritual','indoor'],true,65,'富士山と人々の信仰・文化の関係を深く学ぶ屋内展示。','静岡県富士山世界遺産センター 静岡県富士宮市','https://mtfuji-whc.jp/','開館時間・チケット・展示内容は公式案内を確認。'),
entry('susono','goryu','五竜の滝・中央公園','🌊','nature',['nature','photo'],false,60,'市街地近くで五筋の滝と公園の緑に出会う。','裾野市中央公園 五竜の滝 静岡県裾野市','https://www.city.susono.shizuoka.jp/kanko/2/4/4/18440.html','水辺・段差・足元の安全に注意。施設の利用状況を確認。'),
entry('susono','suyama','須山浅間神社','⛩️','spiritual',['spiritual','history','nature'],false,55,'富士山須山口登山道の起点。杉の大木と信仰の歴史を感じる。','須山浅間神社 静岡県裾野市須山722','https://www.city.susono.shizuoka.jp/soshiki/4/5/3/2/1/2124.html','神聖な場所のため参拝・撮影マナーを守る。'),
entry('susono','forest','富士山南東麓・森の自然散策','🌲','nature',['nature','mountain','photo'],false,75,'富士山麓の森と裾野の自然をテーマにした探索候補。','裾野市 十里木 自然散策 静岡県','https://www.city.susono.shizuoka.jp/kanko/susono_trip/effort/22591.html','特定の登山道・所要時間・通行可否は未確認。現地で安全なコースを選ぶ。'),
entry('susono','history','裾野の歴史・富士山信仰','📜','history',['history','spiritual'],true,55,'須山口と地域文化の背景を、公式案内から調べてみる屋内寄りの学習候補。','裾野市 郷土資料 歴史 静岡県','https://www.susonokanko.jp/','特定の展示施設が営業していると断定しない。訪問前に公式情報を確認。'),
entry('oyama','chikai','誓いの丘公園・モクオカ','🔔','photo',['photo','nature','mountain'],false,55,'富士山を眺められる公園と展望スポット。','誓いの丘公園 静岡県駿東郡小山町竹之下3660-59','https://www.fuji-oyama.jp/uploaded/attachment/3233.pdf','富士山の眺望は天候次第。道路上での撮影を避ける。'),
entry('oyama','ashigara','足柄峠・足柄城跡','⛰️','mountain',['mountain','history','photo'],false,75,'古道と城跡の歴史をたどり、峠から富士山を望む。','足柄峠 足柄城跡 静岡県駿東郡小山町','https://www.fuji-oyama.jp/site/kanko/4278.html','峠道・急斜面・日没に注意。登山道の通行状況を確認。'),
entry('oyama','subashiri','冨士浅間神社（須走）','⛩️','spiritual',['spiritual','history'],false,55,'須走口登山道の起点として富士講の歴史を伝える神社。','冨士浅間神社 静岡県駿東郡小山町須走126','https://www.pref.shizuoka.jp/kankosports/kanko/mtfuji/1002809/1002802/1020132.html','境内の参拝ルールを守り、立入制限に従う。'),
entry('oyama','fuji-speedway','富士スピードウェイ周辺','🏎️','industry',['industry','photo'],true,65,'モータースポーツ文化に触れる、地域ならではの候補。','富士スピードウェイ 静岡県駿東郡小山町','https://kanko-oyama.jp/asobu/','レース・見学・施設営業日と入場料は未確認。敷地への無断立入不可。'),
entry('shizuoka','toro','登呂遺跡と弥生の暮らし','🏺','history',['history','photo'],false,65,'弥生時代の住まいと稲作の歴史を体感する。','登呂遺跡 静岡県静岡市駿河区','https://www.visit-shizuoka.com/','史跡内の利用・展示・体験の有無は公式情報を確認。'),
entry('shizuoka','mochimune','用宗港・港町歩き','⚓','food',['food','port','photo'],false,65,'港町の小道と漁港の雰囲気、地元の食を楽しむ。','用宗漁港 静岡県静岡市駿河区','https://www.visit-shizuoka.com/','港湾作業区域には入らない。食堂営業・漁期・商品価格は未確認。'),
entry('shizuoka','okushizu','オクシズ・山里と渓谷','🌲','nature',['nature','mountain','photo'],false,90,'静岡市の山間地域の里山・渓谷を楽しむ広域探索候補。','オクシズ 静岡県静岡市','https://www.visit-shizuoka.com/','オクシズは広域。登山・交通・通行止め・目的地を事前確認。'),
entry('shizuoka','miho','三保松原・海と松林','🌊','photo',['photo','nature','fuji'],false,65,'松林と海岸の景観から富士山を眺める。','三保松原 静岡県静岡市清水区','https://www.visit-shizuoka.com/','富士山が見えるかは天候次第。浜辺での安全と遊泳規則に注意。'),
entry('shizuoka','shizuoka-center','駿府城公園・歴史散策','🏯','history',['history','photo','food'],false,65,'街中で徳川家康の歴史と市街の食文化に触れる。','駿府城公園 静岡県静岡市葵区','https://www.visit-shizuoka.com/','イベント・入館・開放の最新情報を確認。')
];
export const areaById=id=>areas.find(a=>a.id===id)||areas[0];
export function resolveArea(id){return areas.some(a=>a.id===id)?id:'fuji'}
export function getAreaSpots(id,fujiSpots=[]){const region=resolveArea(id);return region==='fuji'?[...fujiSpots]:regionSpots.filter(s=>s.area===region)}
export const areaLabel=(area,locale)=>({ja:area.name,en:area.en,ko:area.ko,'zh-CN':area.zhCN,'zh-TW':area.zhTW}[locale]||area.en);
export const areaSearch=(area,keyword)=>[keyword,area.name,'静岡県'].filter(Boolean).join(' ');
export function areaLink(areaId,locale='ja'){const p=new URLSearchParams({area:resolveArea(areaId),lang:locale});return '?'+p.toString()}
