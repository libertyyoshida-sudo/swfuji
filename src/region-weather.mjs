// Weather-aware editorial first impression, not a real-time forecast or host booking feed.
// Weather is entered by the visitor. The local-host idea is a proposed experience, NOT an available host.
export const regionJourneys={
fuji:{outdoorId:'port',fallbackIds:['museum','factory'],localHostIdea:'地元の人と工場・港・吉原の食や文化を巡る。雨の日はかぐや姫ミュージアムで歴史を聞く。',outdoorStory:'富士山と港・工場の景色を目指して来たのに、曇りや雨で見えない…',badWeatherHook:'富士山が隠れても、紙と港と商店街の物語へ。'},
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
iwata:{outdoorId:'iwata-shishigahana',fallbackIds:['iwata-fragrance'],localHostIdea:'香りと東海道・地元文化に詳しい人と、磐田の別の顔を知る。',outdoorStory:'獅子ヶ鼻の森を歩こうとしたが雨で危険…',badWeatherHook:'香りの博物館で五感を使った体験へ。'}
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
