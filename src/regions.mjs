// Multi-region MVP editorial catalog (2026-11). All locations are candidate recommendations,
// NOT contracted experiences; booking/price/availability are unverified. Use official source links.
// Area IDs are stable and deliberately separate from the display names/localizations.
export const areas=[
{id:'fuji',name:'富士市',en:'Fuji City',ko:'후지시',zhCN:'富士市',zhTW:'富士市',icon:'🏭',slogan:'富士山の向こうに、工場・港・文化の旅。',hook:'工場夜景・かぐや姫・吉原・紙のまち',hero:'🏭 🌃 ⚓',keywords:['factory','night','photo','food'],featured:'富士山が見えない日も、おもしろい。'},
{id:'fujinomiya',name:'富士宮市',en:'Fujinomiya',ko:'후지노미야시',zhCN:'富士宫市',zhTW:'富士宮市',icon:'💧',slogan:'山の恵みを、滝と湧水と食で味わう。',hook:'白糸の滝・田貫湖・浅間大社・朝霧',hero:'💧 🏞️ ⛩️',keywords:['nature','photo','spiritual','food'],featured:'富士山を登らず、麓の物語へ。'},
{id:'susono',name:'裾野市',en:'Susono',ko:'스소노시',zhCN:'裾野市',zhTW:'裾野市',icon:'🌳',slogan:'滝と森、静かな富士山信仰を歩く。',hook:'五竜の滝・須山浅間神社・森と丘',hero:'🌳 ⛩️ 🌊',keywords:['nature','mountain','spiritual','photo'],featured:'知らなかった裾野に出会う。'},
{id:'oyama',name:'小山町',en:'Oyama Town',ko:'오야마정',zhCN:'小山町',zhTW:'小山町',icon:'⛰️',slogan:'峠の歴史と、金太郎の里をめぐる。',hook:'誓いの丘・足柄峠・須走浅間神社',hero:'⛰️ 🔔 📜',keywords:['mountain','photo','spiritual','history'],featured:'通り過ぎていた町が、目的地になる。'},
{id:'shizuoka',name:'静岡市',en:'Shizuoka City',ko:'시즈오카시',zhCN:'静冈市',zhTW:'靜岡市',icon:'🍵',slogan:'茶・港・古代の暮らし、奥の山へ。',hook:'用宗・登呂・オクシズ・三保',hero:'🍵 ⚓ 🏺',keywords:['food','history','nature','photo'],featured:'有名観光の、その先へ。'},
{id:'mishima',name:'三島市',en:'Mishima City',ko:'미시마시',zhCN:'三岛市',zhTW:'三島市',icon:'🌉',slogan:'富士山の眺望と水のまち、雨なら美術と食。',hook:'三島スカイウォーク・源兵衛川・佐野美術館',hero:'🌉 💧 🎨',keywords:["photo","nature","history"],featured:'雲の向こうにも三島がある。'},
{id:'shimada',name:'島田市',en:'Shimada City',ko:'시마다시',zhCN:'岛田市',zhTW:'島田市',icon:'🌉',slogan:'蓬莱橋の景色、雨なら茶と東海道。',hook:'蓬莱橋・大井川・茶の都',hero:'🌉 🍵 🚂',keywords:["photo","history","food"],featured:'橋だけじゃない、大井川のまち。'},
{id:'yaizu',name:'焼津市',en:'Yaizu City',ko:'야이즈시',zhCN:'烧津市',zhTW:'燒津市',icon:'🐟',slogan:'海と富士山が見えない日も、港の食と水。',hook:'高草山・焼津港・魚・深層水',hero:'🐟 ⛰️ 🌊',keywords:["mountain","food","photo"],featured:'海の向こうが曇りでも、焼津はおいしい。'},
{id:'makinohara',name:'牧之原市',en:'Makinohara City',ko:'마키노하라시',zhCN:'牧之原市',zhTW:'牧之原市',icon:'🏖️',slogan:'波と海岸のまち、雨ならお茶の奥へ。',hook:'静波海岸・相良海岸・茶畑',hero:'🏖️ 🍵 🌊',keywords:["photo","nature","food"],featured:'海に入れない日も、お茶を楽しむ。'},
{id:'fujieda',name:'藤枝市',en:'Fujieda City',ko:'후지에다시',zhCN:'藤枝市',zhTW:'藤枝市',icon:'🌸',slogan:'池と花の景色、雨なら文学とまちの味。',hook:'蓮華寺池公園・朝ラーメン・文学館',hero:'🌸 🍜 📚',keywords:["nature","food","history"],featured:'花が見えない日も、藤枝を深く。'},
{id:'kakegawa',name:'掛川市',en:'Kakegawa City',ko:'가케가와시',zhCN:'挂川市',zhTW:'掛川市',icon:'🏯',slogan:'城と茶畑、雨なら花鳥と工芸へ。',hook:'掛川城・花鳥園・お茶・城下町',hero:'🏯 🦜 🍵',keywords:["history","nature","food"],featured:'天守が雨でも、驚きは続く。'},
{id:'iwata',name:'磐田市',en:'Iwata City',ko:'이와타시',zhCN:'磐田市',zhTW:'磐田市',icon:'🌲',slogan:'森の冒険、雨なら香りと地域文化。',hook:'獅子ヶ鼻・香りの博物館・見付',hero:'🌲 🌺 🏺',keywords:["mountain","nature","history"],featured:'森が歩けない日にも、新しい発見。'}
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
entry('susono','history','若山牧水記念室・深良用水展示','📜','history',['history','spiritual','indoor'],true,55,'裾野市民文化センターにある地域の文学・深良用水の歴史を知る展示。','裾野市民文化センター 静岡県裾野市石脇586','https://www.city.susono.shizuoka.jp/faq/2/7/susonoshi_fuzisansiryoukan/12635.html','展示室の開放状況・イベント・休館日を公式情報で確認。'),
entry('oyama','chikai','誓いの丘公園・モクオカ','🔔','photo',['photo','nature','mountain'],false,55,'富士山を眺められる公園と展望スポット。','誓いの丘公園 静岡県駿東郡小山町竹之下3660-59','https://www.fuji-oyama.jp/uploaded/attachment/3233.pdf','富士山の眺望は天候次第。道路上での撮影を避ける。'),
entry('oyama','ashigara','足柄峠・足柄城跡','⛰️','mountain',['mountain','history','photo'],false,75,'古道と城跡の歴史をたどり、峠から富士山を望む。','足柄峠 足柄城跡 静岡県駿東郡小山町','https://www.fuji-oyama.jp/site/kanko/4278.html','峠道・急斜面・日没に注意。登山道の通行状況を確認。'),
entry('oyama','subashiri','冨士浅間神社（須走）','⛩️','spiritual',['spiritual','history'],false,55,'須走口登山道の起点として富士講の歴史を伝える神社。','冨士浅間神社 静岡県駿東郡小山町須走126','https://www.pref.shizuoka.jp/kankosports/kanko/mtfuji/1002809/1002802/1020132.html','境内の参拝ルールを守り、立入制限に従う。'),
entry('oyama','fuji-speedway','富士モータースポーツミュージアム','🏎️','industry',['industry','history','indoor'],true,65,'世界のレーシングカーやモータースポーツの歴史を屋内で見る。','富士モータースポーツミュージアム 静岡県駿東郡小山町大御神645','https://fuji-motorsports-museum.jp/','入館料金・営業日・展示内容は公式確認。サーキットへの入場とは別。'),
entry('shizuoka','toro','登呂遺跡と弥生の暮らし','🏺','history',['history','photo'],false,65,'弥生時代の住まいと稲作の歴史を体感する。','登呂遺跡 静岡県静岡市駿河区','https://www.visit-shizuoka.com/','史跡内の利用・展示・体験の有無は公式情報を確認。'),
entry('shizuoka','mochimune','用宗港・港町歩き','⚓','food',['food','port','photo'],false,65,'港町の小道と漁港の雰囲気、地元の食を楽しむ。','用宗漁港 静岡県静岡市駿河区','https://www.visit-shizuoka.com/','港湾作業区域には入らない。食堂営業・漁期・商品価格は未確認。'),
entry('shizuoka','okushizu','オクシズ・山里と渓谷','🌲','nature',['nature','mountain','photo'],false,90,'静岡市の山間地域の里山・渓谷を楽しむ広域探索候補。','オクシズ 静岡県静岡市','https://www.visit-shizuoka.com/','オクシズは広域。登山・交通・通行止め・目的地を事前確認。'),
entry('shizuoka','miho','三保松原・海と松林','🌊','photo',['photo','nature','fuji'],false,65,'松林と海岸の景観から富士山を眺める。','三保松原 静岡県静岡市清水区','https://www.visit-shizuoka.com/','富士山が見えるかは天候次第。浜辺での安全と遊泳規則に注意。'),
entry('shizuoka','shizuoka-center','駿府城公園・歴史散策','🏯','history',['history','photo','food'],false,65,'街中で徳川家康の歴史と市街の食文化に触れる。','駿府城公園 静岡県静岡市葵区','https://www.visit-shizuoka.com/','イベント・入館・開放の最新情報を確認。'),
entry('shizuoka','museum','静岡市美術館','🎨','history',['art','history','indoor'],true,65,'静岡駅近くで企画展示と地域文化を楽しめる屋内美術館。','静岡市美術館 静岡県静岡市葵区紺屋町17-1','https://shizubi.jp/','展示会期・休館日・入場料を公式確認。'),
entry('mishima','skywalk','三島スカイウォーク','🌉','photo',["photo","nature"],false,70,'富士山の眺望が人気の吊橋。天候・風で景色や営業条件が変わる。','三島スカイウォーク 静岡県三島市','https://mishima-skywalk.jp/','強風・悪天候時の営業可否を確認'),
entry('mishima','sano','佐野美術館','🎨','history',["history","art"],true,60,'美術品と季節の企画展を屋内で楽しむ。','佐野美術館 静岡県三島市','https://www.sanobi.or.jp/','展示会期・休館日・入館料要確認'),
entry('mishima','genbei','源兵衛川・水辺の散歩','💧','nature',["nature","photo"],false,45,'湧水の流れる街の小径。','源兵衛川 静岡県三島市','https://www.mishima-kankou.com/','増水・滑りやすい川辺に注意'),
entry('shimada','horai','蓬莱橋','🌉','photo',["photo","history"],false,60,'長い木造歩道橋を渡り、大井川の風景を楽しむ。','蓬莱橋 静岡県島田市','https://www.city.shimada.shizuoka.jp/kanko-docs/houraibashi.html','増水・強風・通行止め確認'),
entry('shimada','tea','ふじのくに茶の都ミュージアム','🍵','history',["history","food","indoor"],true,75,'日本のお茶の文化を屋内展示や体験で学ぶ。','ふじのくに茶の都ミュージアム 静岡県島田市','https://tea-museum.jp/','営業・体験予約・料金確認'),
entry('shimada','oyaizu','大井川鐵道と川の文化','🚂','history',["history","photo"],false,80,'鉄道と大井川の風景を眺める。','新金谷駅 静岡県島田市','https://daitetsu.jp/','列車運行と乗車の可否は別途確認'),
entry('yaizu','takakusa','高草山・満観峰の眺望','⛰️','mountain',["mountain","photo","nature"],false,90,'晴れた日の駿河湾や富士山の展望が魅力。','高草山 静岡県焼津市','https://www.city.yaizu.lg.jp/','登山道・天候・装備・所要時間を現地確認'),
entry('yaizu','deepsea','駿河湾深層水ミュージアム','🌊','history',["history","nature","indoor"],true,50,'焼津の深層水と海について屋内で学ぶ。','駿河湾深層水ミュージアム 静岡県焼津市','https://www.city.yaizu.lg.jp/','展示・開館日・アクセス確認'),
entry('yaizu','fish','焼津さかなセンター','🐟','food',["food","indoor"],true,65,'魚介・地元の食を屋内で見つける。','焼津さかなセンター 静岡県焼津市','https://www.sakana-center.com/','店舗・価格・営業日を確認'),
entry('makinohara','shizunami','静波海岸','🏖️','photo',["photo","nature"],false,75,'海と波を楽しむ。晴れと風に左右される屋外スポット。','静波海岸 静岡県牧之原市','https://www.city.makinohara.shizuoka.jp/','海況・遊泳規制・荒天時は海に入らない'),
entry('makinohara','tea','グリンピア牧之原・お茶文化','🍵','food',["food","history","indoor"],true,60,'お茶の製造や文化に触れる屋内の体験候補。','グリンピア牧之原 静岡県牧之原市','https://www.grinpia.com/','工場見学・体験受入・営業は要確認'),
entry('makinohara','sagara','相良海岸と海のまち','🌅','photo',["photo","nature"],false,55,'地元の海岸を散策する。','相良海岸 静岡県牧之原市','https://www.city.makinohara.shizuoka.jp/','高波・風・立入規制に注意'),
entry('fujieda','rengeji','蓮華寺池公園','🌸','nature',["nature","photo"],false,70,'池の周りの花と散歩道を楽しむ。','蓮華寺池公園 静岡県藤枝市','https://www.city.fujieda.shizuoka.jp/','花の季節・悪天候時の足元に注意'),
entry('fujieda','museum','藤枝市郷土博物館・文学館','📚','history',["history","art","indoor"],true,60,'地域史と文学を屋内で知る。','藤枝市郷土博物館 文学館 静岡県藤枝市','https://www.city.fujieda.shizuoka.jp/','開館日・企画展示を確認'),
entry('fujieda','ramen','藤枝朝ラーメン文化','🍜','food',["food","indoor"],true,50,'地元で愛される朝のラーメン文化。','朝ラーメン 静岡県藤枝市','https://www.city.fujieda.shizuoka.jp/','個別店舗の朝営業時間・価格を確認'),
entry('kakegawa','castle','掛川城と城下町の眺望','🏯','history',["history","photo"],false,75,'晴れた日に天守周辺を散策。','掛川城 静岡県掛川市','https://kakegawajo.com/','雨天・強風時の天守見学状況に注意'),
entry('kakegawa','birds','掛川花鳥園','🦜','nature',["nature","indoor"],true,80,'全天候型エリアで鳥や花と触れ合う候補。','掛川花鳥園 静岡県掛川市','https://k-hana-tori.com/','屋外展示もあるため全館屋内ではない。営業と体験条件を確認'),
entry('kakegawa','tea','掛川茶の飲み比べ','🍵','food',["food","indoor"],true,55,'地元のお茶を楽しむ屋内体験を探す。','掛川茶 カフェ 静岡県掛川市','https://www.city.kakegawa.shizuoka.jp/','店・体験の実施有無と予約を確認'),
entry('iwata','shishigahana','獅子ヶ鼻公園','🌲','mountain',["mountain","nature","photo"],false,80,'岩場と森の自然散策。','獅子ヶ鼻公園 静岡県磐田市','https://www.city.iwata.shizuoka.jp/','滑落・増水・悪天候時は入山しない'),
entry('iwata','fragrance','磐田市香りの博物館','🌺','history',["history","art","indoor"],true,60,'香りと文化を体験する屋内展示。','磐田市香りの博物館 静岡県磐田市','https://www.iwata-kaori.jp/','休館日・体験実施・料金確認'),
entry('iwata','heritage','見付宿・街の歴史','📜','history',["history","photo"],false,55,'東海道沿いの街並みと文化を訪ねる。','見付宿 静岡県磐田市','https://www.city.iwata.shizuoka.jp/','私有地・道路での撮影に注意')
];
export const areaById=id=>areas.find(a=>a.id===id)||areas[0];
export function resolveArea(id){return areas.some(a=>a.id===id)?id:'fuji'}
export function getAreaSpots(id,fujiSpots=[]){const region=resolveArea(id);return region==='fuji'?[...fujiSpots]:regionSpots.filter(s=>s.area===region)}
export const areaLabel=(area,locale)=>({ja:area.name,en:area.en,ko:area.ko,'zh-CN':area.zhCN,'zh-TW':area.zhTW}[locale]||area.en);
export const areaSearch=(area,keyword)=>[keyword,area.name,'静岡県'].filter(Boolean).join(' ');
export function areaLink(areaId,locale='ja'){const p=new URLSearchParams({area:resolveArea(areaId),lang:locale});return '?'+p.toString()}
