// Weather-aware editorial first impression, not a real-time forecast or host booking feed.
// Weather is entered by the visitor. The local-host idea is a proposed experience, NOT an available host.
export const regionJourneys={
fuji:{outdoorId:'dreambridge',fallbackIds:['museum','factory'],localHostIdea:'地元の人と工場・港・吉原の食や文化を巡る。雨の日はかぐや姫ミュージアムで歴史を聞く。',outdoorStory:'富士山と港・工場の景色を目指して来たのに、曇りや雨で見えない…',badWeatherHook:'富士山が隠れても、紙と港と商店街の物語へ。'},
fujinomiya:{outdoorId:'fujinomiya-shiraito',fallbackIds:['fujinomiya-heritage'],localHostIdea:'地元の富士山文化に詳しい人と、湧水・信仰・食の歴史を短時間で巡る。',outdoorStory:'白糸ノ滝や富士山の眺めを楽しみに来たけれど、雨が強い…',badWeatherHook:'世界遺産センターで富士山の文化を知る時間へ。'},
susono:{outdoorId:'susono-goryu',fallbackIds:['susono-history'],localHostIdea:'須山口の昔の山旅と裾野の暮らしを、地域の歴史好きと語り合う。',outdoorStory:'森や五竜の滝を歩くつもりが、雨で足元が心配…',badWeatherHook:'屋内で地域史を学ぶ候補を探し、次の晴れの日に備える。'},
oyama:{outdoorId:'oyama-chikai',fallbackIds:['oyama-fuji-speedway'],localHostIdea:'足柄峠の昔話やモータースポーツの土地柄を、地元の人と語る。',outdoorStory:'誓いの丘からの富士山が雲に隠れてしまった…',badWeatherHook:'モータースポーツなど屋内寄りの文化体験を探そう。'},
shizuoka:{outdoorId:'shizuoka-miho',fallbackIds:['shizuoka-museum'],localHostIdea:'用宗の港やお茶の暮らしを、地域の詳しい人と短時間で楽しむ。',outdoorStory:'三保松原の富士山が見えない、海沿いを歩くには雨が強い…',badWeatherHook:'静岡市美術館など屋内の文化へ切り替えよう。'},
mishima:{outdoorId:'mishima-skywalk',fallbackIds:['mishima-sano'],localHostIdea:'地元の水辺、源兵衛川と食文化を知る人と歩く。',outdoorStory:'吊橋から富士山を眺めたかったのに、悪天候…',badWeatherHook:'美術館や地元食文化を楽しむ時間に変更。'},
shimada:{outdoorId:'shimada-horai',fallbackIds:['shimada-tea'],localHostIdea:'茶師や地元のお茶好きと、東海道の歴史とお茶を楽しむ。',outdoorStory:'蓬莱橋を渡りたかったが、雨と風が気になる…',badWeatherHook:'お茶の文化を五感で学ぶ屋内体験へ。'},
yaizu:{outdoorId:'yaizu-takakusa',fallbackIds:['yaizu-deepsea','yaizu-fish'],localHostIdea:'焼津の魚や港の暮らしを知る人と、地元の味を発見する。',outdoorStory:'駿河湾と富士山の眺望が雲で隠れてしまった…',badWeatherHook:'魚介グルメと深海・海洋の学びを楽しもう。'},
makinohara:{outdoorId:'makinohara-shizunami',fallbackIds:['makinohara-tea'],localHostIdea:'茶畑の仕事や地元の飲み方を、お茶好きの人に教わる。',outdoorStory:'海岸で遊びたかったのに、風と雨が強い…',badWeatherHook:'お茶の製造と味を知る屋内の過ごし方へ。'},
fujieda:{outdoorId:'fujieda-rengeji',fallbackIds:['fujieda-museum','fujieda-ramen'],localHostIdea:'花と地元ラーメン文化を、藤枝の暮らしに詳しい人と巡る。',outdoorStory:'蓮華寺池の花や散策を目指したのに雨…',badWeatherHook:'藤枝の文学・歴史や朝ラーメンを楽しもう。'},
kakegawa:{outdoorId:'kakegawa-castle',fallbackIds:['kakegawa-birds','kakegawa-tea'],localHostIdea:'お茶好きや城下町に詳しい人と、掛川の文化を短時間で巡る。',outdoorStory:'掛川城を晴れた空の下で撮影するはずが雨…',badWeatherHook:'花鳥園や茶の文化へ予定を切り替えよう。'},
iwata:{outdoorId:'iwata-shishigahana',fallbackIds:['iwata-fragrance'],localHostIdea:'香りと東海道・地元文化に詳しい人と、磐田の別の顔を知る。',outdoorStory:'獅子ヶ鼻の森を歩こうとしたが雨で危険…',badWeatherHook:'香りの博物館で五感を使った体験へ。'},
gifu:{outdoorId:'gifu-kinkazan',fallbackIds:["gifu-museum","gifu-ukai"],localHostIdea:'金華山の眺望が雲で隠れても、信長の城下町の歴史や長良川の鵜飼文化を地元の人から学ぶ。',outdoorStory:'岐阜城跡と金華山の眺望を期待したが悪天候、しかも城天守閣は改修休館中…',badWeatherHook:'岐阜市歴史博物館や長良川うかいミュージアムで戦国と川の文化を楽しむ。'},
hashima:{outdoorId:'hashima-takehana',fallbackIds:["hashima-museum"],localHostIdea:'竹鼻の商店街・藤と祭りの歴史、繊維の街の暮らしを地元の人と歩きながら聞く。',outdoorStory:'竹鼻の藤を見に来たけれど雨、季節も合わないかも…',badWeatherHook:'歴史民俗資料館と映画資料館で羽島の暮らしを知る。'},
ogaki:{outdoorId:'ogaki-suimon',fallbackIds:["ogaki-basho"],localHostIdea:'水門川沿いの道や老舗の味、芭蕉の足跡を地元の文学好きと短時間でたどる。',outdoorStory:'水門川沿いを散策するはずが雨と増水で難しい…',badWeatherHook:'奥の細道むすびの地記念館で旅人・芭蕉の世界へ。'},
toyohashi:{outdoorId:'toyohashi-nonhoi',fallbackIds:["toyohashi-futagawa","toyohashi-nature-museum"],localHostIdea:'二川宿・路面電車・地元の食など、豊橋の暮らしに詳しい人と巡る。',outdoorStory:'のんほいパークの屋外を満喫するつもりが雨…',badWeatherHook:'二川宿の江戸文化や自然史博物館で屋内の発見へ。'},
anjo:{outdoorId:'anjo-denpark',fallbackIds:["anjo-history"],localHostIdea:'農業・三河の生活文化と地域の歴史を知る人と楽しむ。',outdoorStory:'デンパークの花や庭園を楽しみに来たが天気が悪い…',badWeatherHook:'安城市歴史博物館で三河の歴史と暮らしへ。'},
maibara:{outdoorId:'maibara-ibuki',fallbackIds:["maibara-history"],localHostIdea:'伊吹山の自然、旧中山道や宿場の暮らしを地域ガイドと語らいながら巡る。',outdoorStory:'伊吹山の景色を見に来たけれど雲と雨、入山できない…',badWeatherHook:'柏原宿歴史館で中山道の旅人の物語へ。'},
fukuroi:{outdoorId:'fukuroi-yuri',fallbackIds:["fukuroi-tea-museum"],localHostIdea:'花が咲く時期と雨を見極め、茶文化や遠州三山の由来を地元の人から教わる。',outdoorStory:'可睡ゆりの園を楽しみに来たけれど、雨か開園期間外だった…',badWeatherHook:'週末なら茶文化資料館などでお茶の物語を知る。開館は要確認。'},
kosai:{outdoorId:'kosai-arai-beach',fallbackIds:["kosai-sekisho","kosai-craft"],localHostIdea:'湖と海の暮らし、東海道の関所、浜名湖の食を地元の人と巡る。',outdoorStory:'新居弁天の海を楽しみに来たが雨と風で難しい…',badWeatherHook:'新居関所史料館、海湖館の屋内クラフトを検討。'},
omaezaki:{outdoorId:'omaezaki-lighthouse',fallbackIds:["omaezaki-power","omaezaki-fish"],localHostIdea:'漁港の暮らしや魚介を地元の人と楽しみ、岬の物語を知る。',outdoorStory:'御前埼灯台の景色を楽しみに来たけれど強風と雨…',badWeatherHook:'浜岡原子力館や魚市場で海の暮らしを体験。'},
kikugawa:{outdoorId:'kikugawa-terrace',fallbackIds:["kikugawa-kuroda"],localHostIdea:'茶づくりと代官屋敷の歴史を、地元の人から聞いて短時間で巡る。',outdoorStory:'茶畑と棚田を見たいが雨で農道に入りにくい…',badWeatherHook:'代官屋敷の資料展示など文化を知る。営業は要確認。'},
mori:{outdoorId:'mori-oguni',fallbackIds:["mori-history"],localHostIdea:'小國神社の季節や遠州の古い町並みを地元の人に案内してもらう。',outdoorStory:'小國神社の参道散策を楽しみにしていたが大雨…',badWeatherHook:'歴史資料館などの屋内展示を探し、地域の物語を聞く。'},
yoshida:{outdoorId:'yoshida-koyama',fallbackIds:["yoshida-exhibit"],localHostIdea:'戦国の城跡やうなぎなど、地元の歴史と食を住民から教わる。',outdoorStory:'小山城の展望台からの景色が見えない…',badWeatherHook:'同施設の歴史展示室などを楽しむ。開館は要確認。'},
kawanehon:{outdoorId:'kawanehon-lake',fallbackIds:["kawanehon-music","kawanehon-tea"],localHostIdea:'奥大井の鉄道・茶・山の暮らしを地元の人と語りながら体験する。',outdoorStory:'湖上駅の景観を楽しむ予定が雨や交通条件で難しい…',badWeatherHook:'音戯の郷・茶茗舘の体験候補へ切り替える。'},
shimizucho:{outdoorId:'shimizucho-kakita',fallbackIds:['shimizucho-water'],localHostIdea:'富士山の湧水と地域の水文化を地元の人と探す。',outdoorStory:'柿田川湧水の散策を予定したが雨が強い…',badWeatherHook:'水の文化を知る屋内学習候補へ切り替える。開催・開館は未確認。'},
nagaizumi:{outdoorId:'nagaizumi-ayutsubo',fallbackIds:['nagaizumi-buffet'],localHostIdea:'滝と溶岩の物語、芸術や地域の暮らしを地元の人と知る。',outdoorStory:'鮎壺の滝を楽しみに来たが雨で近づきにくい…',badWeatherHook:'美術館など屋内の文化へ切り替える。'}
};
export function leadAttraction(areaId,spots,weather='sunny'){
 const p=regionJourneys[areaId];if(!p)return spots[0]||null;
 const target=weather==='sunny'?p.outdoorId:p.fallbackIds[0];
 return spots.find(s=>s.id===target)||spots.find(s=>weather!=='sunny'&&s.indoor)||spots[0]||null;
}
export function chooseWeatherCandidates(areaId,spots,weather='sunny'){
 const p=regionJourneys[areaId]; if(!p)return weather==='rainy'?spots.filter(s=>s.indoor):spots;
 const ids=weather==='sunny'?[p.outdoorId,...p.fallbackIds]:[...p.fallbackIds,p.outdoorId];
 const pool=weather==='rainy'?spots.filter(s=>s.indoor):spots;
 return [...pool].sort((a,b)=>{
  const ai=ids.indexOf(a.id),bi=ids.indexOf(b.id);
  const rank=x=>x<0?999:x;
  return rank(ai)-rank(bi);
 });
}
export const stayOptions=[{id:'half',label:'半日・約3時間'},{id:'day',label:'1日'}];

export function weatherUi(locale='ja'){
const messages={
ja:{titleSunny:'まずは、この地域の定番の屋外スポットへ。',titleBad:'天気が悪くても、ほかにも楽しめる！',missed:'{spot}を楽しみに来たのに、天候がいまひとつ…',good:'晴れているなら、まずは見たかった景色へ。そのあと地元ならではの体験へ。',next:'景色が見えなくても、地域文化や屋内体験へ切り替えよう。',sunny:'☀ 晴れ',cloudy:'☁ 曇り',rainy:'☂ 雨',half:'⏱ 半日・約3時間',day:'🕘 1日',lead:'📸 第一候補：',fallback:'☂ 天気が悪いなら：',outdoor:'屋外・天候の影響あり',indoors:'屋内候補・開館状況は要確認',details:'スポット詳細 →',host:'🤝 地元ローカルの詳しい人と、限られた時間で遊ぶ',hostIdea:'地域に詳しい人と、{area}の文化・暮らしを楽しむ。',hostButton:'地元ホストのマッチングデモ →',hostWarning:'地元ホストの募集・本人確認・予約は未実施。現在は構想デモです。',plan:'この条件でプランをつくる →',kicker:'🌦 天気が変わっても大丈夫'},
en:{titleSunny:'Start with the outdoor highlight.',titleBad:'Bad weather? There is still plenty to enjoy!',missed:'You came for {spot}, but the weather has changed.',good:'Explore the view first, then discover local experiences.',next:'Switch to local culture and indoor discoveries.',sunny:'☀ Sunny',cloudy:'☁ Cloudy',rainy:'☂ Rainy',half:'⏱ Half-day · 3 hours',day:'🕘 Full day',lead:'📸 Outdoor highlight: ',fallback:'☂ If weather changes: ',outdoor:'Outdoor · weather-dependent',indoors:'Indoor idea · check opening hours',details:'View details →',host:'🤝 Explore with someone who knows this place',hostIdea:'Meet a local to explore {area}, its culture and everyday life.',hostButton:'Local host matching demo →',hostWarning:'No local hosts are verified or available for booking yet. Demo concept only.',plan:'Build my local itinerary →',kicker:'🌦 Plans can change with the weather'},
ko:{titleSunny:'먼저 대표 야외 명소로 떠나요.',titleBad:'날씨가 나빠도 즐길 거리가 많아요!',missed:'{spot}을 보러 왔지만 날씨가 좋지 않네요.',good:'맑은 날 풍경을 보고 지역의 특별한 체험도 즐겨요.',next:'실내 문화와 현지 체험으로 계획을 바꿔보세요.',sunny:'☀ 맑음',cloudy:'☁ 흐림',rainy:'☂ 비',half:'⏱ 반나절 · 3시간',day:'🕘 하루',lead:'📸 대표 야외 명소: ',fallback:'☂ 날씨가 안 좋다면: ',outdoor:'야외 · 날씨 영향',indoors:'실내 후보 · 운영시간 확인',details:'자세히 보기 →',host:'🤝 지역을 잘 아는 사람과 함께 탐험해요',hostIdea:'현지인과 {area}의 문화와 생활을 경험해 보세요.',hostButton:'로컬 호스트 매칭 데모 →',hostWarning:'실제 호스트 등록이나 예약은 아직 제공하지 않습니다.',plan:'여행 일정 만들기 →',kicker:'🌦 날씨가 바뀌어도 괜찮아요'},
'zh-CN':{titleSunny:'先从代表性户外景点开始。',titleBad:'天气不好？还有很多精彩体验！',missed:'原本想去{spot}，但天气不太理想。',good:'晴天先欣赏风景，再体验当地文化。',next:'改为探索室内文化和当地体验吧。',sunny:'☀ 晴天',cloudy:'☁ 阴天',rainy:'☂ 下雨',half:'⏱ 半天·3小时',day:'🕘 一天',lead:'📸 代表户外景点：',fallback:'☂ 天气不好时：',outdoor:'户外·受天气影响',indoors:'室内候选·请确认开放时间',details:'查看详情 →',host:'🤝 和熟悉当地的人一起探索',hostIdea:'和当地人体验{area}的文化与日常生活。',hostButton:'当地向导匹配演示 →',hostWarning:'尚无已核实或可预订的当地向导，仅供演示。',plan:'制作旅行计划 →',kicker:'🌦 天气变化也能继续探索'},
'zh-TW':{titleSunny:'先從代表性戶外景點開始。',titleBad:'天氣不好？還有很多精彩體驗！',missed:'原本想去{spot}，但天氣不太理想。',good:'晴天先欣賞風景，再體驗在地文化。',next:'改為探索室內文化和在地體驗吧。',sunny:'☀ 晴天',cloudy:'☁ 陰天',rainy:'☂ 下雨',half:'⏱ 半天·3小時',day:'🕘 一天',lead:'📸 代表戶外景點：',fallback:'☂ 天氣不好時：',outdoor:'戶外·受天氣影響',indoors:'室內候選·請確認開放時間',details:'查看詳情 →',host:'🤝 和熟悉在地的人一起探索',hostIdea:'和在地人體驗{area}的文化與日常生活。',hostButton:'在地嚮導配對示範 →',hostWarning:'尚無已核實或可預訂的在地嚮導，僅供示範。',plan:'製作旅行計畫 →',kicker:'🌦 天氣變化也能繼續探索'}
};
return messages[locale]||messages.ja;
}
