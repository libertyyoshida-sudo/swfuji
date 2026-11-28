// Editorial inbound visitor discovery catalog, checked 2026-11-28.
// visitorEvidence: documented=official visitor presence; route=City inbound walking map;
// discovery=not documented as frequently visited by foreign tourists.
// Review snippets are *editorial summaries of common themes*, not quotes, live ratings or foreign-visitor counts.
export const inboundSpots=[
{id:'dreambridge',title:'富士山夢の大橋',emoji:'📸',category:'spot',mapQuery:'富士山夢の大橋 静岡県富士市蓼原',visitorEvidence:'documented',reviews:'SNSで富士山へ続くように見える階段の写真が話題。多くの外国人が訪れる一方、撮影待ちの行列や混雑がある。',description:'富士山を背景に撮影する人気の階段。外国人の来訪は富士市公式資料で確認できます。',tip:'写真は歩道・案内された撮影場所のみ。車道横断、中央分離帯侵入、違法駐車、住宅地への立入は禁止。',source:'https://www.city.fuji.shizuoka.jp/1005330000/p008512.html',reviewSource:'https://www.gltjp.com/ja/directory/item/18437/',tags:['photo','fuji','inbound']},
{id:'tagopark',title:'ふじのくに田子の浦みなと公園',emoji:'⚓',category:'spot',mapQuery:'ふじのくに田子の浦みなと公園 静岡県富士市前田',visitorEvidence:'route',reviews:'海と港、富士山が一度に見える景色、子ども連れに便利な公園設備などが口コミの話題。',description:'富士山夢の大橋から市内を回遊させる公式音声マップの対象地点。',tip:'富士山の見え方は天候次第。駐車・撮影時は港湾区域に注意。',source:'https://www.city.fuji.shizuoka.jp/documents/16071/2-1.pdf',reviewSource:'https://www.google.com/maps/search/?api=1&query='+encodeURIComponent('ふじのくに田子の浦みなと公園 富士市'),tags:['photo','port','inbound']},
{id:'shirasudining',title:'田子の浦港漁協食堂',emoji:'🍚',category:'food',mapQuery:'田子の浦港漁協食堂 富士市前田866-6',visitorEvidence:'route',reviews:'港で食べる生しらす・釜揚げしらす丼が名物。屋根はあるが壁のない開放的な食事環境。',description:'富士市の外国人向け音声マップの対象。港のしらすを味わえる飲食スポット。',tip:'営業は季節・天候・売切れの影響あり。外国人来客数、口コミの国籍別集計は未確認。',source:'https://www.pref.shizuoka.jp/sangyoshigoto/suisan/suisangyo/uocching/1003397/1043925/1028089.html',reviewSource:'https://www.google.com/maps/search/?api=1&query='+encodeURIComponent('田子の浦港漁協食堂 富士市'),tags:['food','seafood','inbound']},
{id:'yoshiwara-inbound',title:'吉原商店街',emoji:'🏮',category:'food',mapQuery:'吉原商店街 静岡県富士市吉原2丁目',visitorEvidence:'route',reviews:'つけナポリタン、そば、和菓子などローカルな店が点在。外国人来訪者の店舗別実績・満足度は未確認。',description:'富士市の外国人観光客向け音声マップに複数の案内地点がある街歩きエリア。',tip:'商店街の各店舗は休業日・メニュー・多言語対応が異なるため事前確認。',source:'https://www.city.fuji.shizuoka.jp/documents/16071/2-1.pdf',reviewSource:'https://www.google.com/maps/search/?api=1&query='+encodeURIComponent('吉原商店街 静岡県富士市'),tags:['food','local','history','inbound']},
{id:'fujihoncho',title:'富士本町商店街',emoji:'🛍️',category:'food',mapQuery:'富士本町商店街 静岡県富士市',visitorEvidence:'route',reviews:'JR富士駅周辺で地元の街並みや店を見つける散策候補。外国語口コミの傾向は未検証。',description:'外国人向け公式音声マップの対象エリア。地域の店舗への立ち寄りを促す拠点。',tip:'営業店と店舗ごとの外国語メニューは別途確認。',source:'https://www.city.fuji.shizuoka.jp/documents/16071/2-1.pdf',reviewSource:'https://www.google.com/maps/search/?api=1&query='+encodeURIComponent('富士本町商店街 富士市'),tags:['food','local','inbound']},
{id:'fujikawa-rakuza',title:'道の駅 富士川楽座',emoji:'🎡',category:'spot',mapQuery:'道の駅 富士川楽座 富士市岩淵',visitorEvidence:'discovery',reviews:'富士山を眺めながらドライブ休憩や土産・食事を楽しむという旅行者の口コミ傾向。外国人来訪比率は未確認。',description:'富士山ビューと食事、買い物を組み合わせやすいドライブの立ち寄り候補。',tip:'サービスエリアと一般道路側のアクセス方法を事前確認。',source:'https://www.fujikawarakuza.co.jp/',reviewSource:'https://www.google.com/maps/search/?api=1&query='+encodeURIComponent('富士川楽座'),tags:['food','photo','inbound']},
{id:'obuchi-sasaba',title:'大淵笹場',emoji:'🍵',category:'spot',mapQuery:'大淵笹場 静岡県富士市大淵',visitorEvidence:'discovery',reviews:'緑の茶畑越しに富士山を撮影できる構図が評価される。外国人来訪人数は未確認。',description:'茶畑と富士山の写真を撮りたい旅行者向けのおすすめ候補。',tip:'茶畑は生産者の仕事場。畑には入らず、駐車・撮影マナーを守る。',source:'https://www.city.fuji.shizuoka.jp/documents/15755/r6fujikankou.pdf',reviewSource:'https://www.google.com/maps/search/?api=1&query='+encodeURIComponent('大淵笹場 富士市'),tags:['photo','fuji','inbound']},
{id:'fujikuru-inbound',title:'富士市サイクルステーション ふじクル',emoji:'🚴',category:'experience',mapQuery:'ふじクル 富士市',visitorEvidence:'route',reviews:'E-BIKE等を借りて景色を巡るための拠点。外国語レビュー件数・評価は未検証。',description:'市の音声マップ掲載地点。富士山夢の大橋だけで終わらないサイクル周遊の起点。',tip:'実際のレンタル予約と料金・車種は公式ページで確認。',source:'https://fuji-cycling.com/rental',reviewSource:'https://www.google.com/maps/search/?api=1&query='+encodeURIComponent('ふじクル 富士市'),tags:['cycle','inbound']}
];
export const evidenceLabels={
documented:'外国人の来訪を公式確認',
route:'外国人向け市公式周遊マップの対象',
discovery:'訪日客向けの参考候補'
};
export const inboundStats={
period:'2025年7月〜2026年6月（四半期調査集計）',
estimatedVisitors:54329,koreanShare:39.2,chineseShare:19.9,taiwanShare:9.8,
sampleResponses:191,source:'https://inbound-data.and-d.co.jp/muni/2210009/'
};
export function filterInbound(items,kind='all'){return kind==='all'?[...items]:items.filter(x=>x.category===kind)}
export function evidenceTier(id){return ['documented','route','discovery'].includes(id)?id:'discovery'}
