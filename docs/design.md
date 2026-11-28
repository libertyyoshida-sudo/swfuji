# SW富士 基本設計 v0.1

## コンセプトと画面
仮称「ふじしTrip」。富士山依存から、工場・港・夜景・香り・食・人の観光へ。ホーム → AI風プラン条件 → 提案旅程 → スポット・体験 → 模擬予約完了 → SNS投稿文コピー。雨天でも楽しめる屋内中心案を用意。

| 画面 | 主な情報 | 操作 |
|---|---|---|
| HOME | ブランド、テーマ、スポット | カテゴリ/プランへ |
| BUILDER | 興味、天候、時間、同行者 | ルールベース旅程生成 |
| PLAN | 時系列旅程、体験候補 | 詳細/予約 |
| EXPLORE | テーマ別スポット | スポット詳細 |
| SPOT | 見どころ、安全注意 | 予約 |
| BOOKING | 日付、人数、合計 | デモ予約確定 |
| CONFIRM | DEMO番号と内訳 | SNS画面へ |
| PHOTO | 写真映えスポットと文章 | 投稿文コピー・Instagramを開く |

## データ契約 (将来TypeScript化)
```ts
type Spot={id:string;title:string;category:string;tags:string[];indoor:boolean;description:string;durationMinutes:number;accessNote:string;photoNote:string;verified:boolean}
type Experience={id:string;spotId:string;title:string;priceYen:number;inventoryStatus:'mock'|'available'|'closed'|'unknown'}
type PlanRequest={interests:string[];weather:'sunny'|'cloudy'|'rainy';duration:'half'|'day';party:'solo'|'couple'|'family'|'friends'}
type Plan={id:string;source:'rules'|'ai';stops:{spotId:string;startTime:string}[];experienceIds:string[]}
type Booking={id:string;experienceId:string;date:string;guests:number;totalYen:number;status:'demo_confirmed'|'confirmed'|'cancelled'}
```

## 拡張境界
PlanProvider：いまは決定的な条件別選択、将来はLLMの構造化出力とカタログID検証。
CatalogProvider：いまは静的配列、将来は承認済CMS。
InventoryProvider：いまは全件mock、将来は事業者APIで在庫再照会。
BookingProvider：いまはlocalStorage、将来はサーバーで冪等性キーを受け二重予約防止。
PaymentProvider：未実装。カード番号は自社DBへ保持せずPSPへ。
ShareProvider：コピーとInstagramリンクのみ。投稿の自動化や投稿済みの誤認なし。

## モックのロジック
興味タグ一致を優先。雨天は屋内だけを候補にする。半日2件、日帰り最大4件。体験額×人数を計算し、日付未入力/不正人数なら確定不可。予約番号は必ずDEMO-で開始。

## 本番化の制御
撮影許可・立入権限・施設実在性・料金・在庫・営業日・地図移動時間の検証が必要。工場煙突の煙は産業景観として扱い、安全性・環境影響は保証しない。外部AIがカタログ外スポットを作れないよう、AI回答はIDのみに制限してバックエンド検証する。ログは同意とデータ最小化を前提とする。

## 品質
375pxからPCまで対応。主要画面のボタンが動く。ルール関数をNode標準テストで検証。実決済と実予約の接続は範囲外。
## 表示の多言語化 v0.2
`src/i18n.mjs` に言語選択・翻訳表示・SNS文面を実装。5ロケール、表示レイヤーのみを翻訳し、IDや予約計算ロジックは不変とする。言語選択はlocalStorageに保存。追加仕様は [i18n.md](i18n.md) を参照。

## Deep tourism / Maps / Food v0.3
- `src/deep-fuji.mjs`: 実在文化資源の解説カタログ、Google Maps URL組立、食の好み・予算（希望上限）の保持。公式情報と掲載許可は区別する。
- `src/logic.mjs`の既存旅程選択を引き続き使う。移動時間・営業・実レストラン価格の最適化は未実装。
- Google Mapsの検索／複数経由地リンクはURL方式でAPIキー不要。実位置情報は送らず、リンクを押した時だけ外部サイトへ遷移。
- 細部は [deep-tourism.md](deep-tourism.md)。

## v0.4 アウトドア・地域史
- `src/outdoors.mjs` と `src/heritage.mjs` を読み込む。既存のIDベース旅程ロジックとGoogle Maps URLを再利用。
- レンタル拠点は旅程の時間帯提案では除外し、詳細から外部の貸出案内に進める。
- かぐや姫の竹採塚は伝承史跡、浅間/琴平/千人塚は考古学的古墳として別カテゴリ扱い。
- 吉原の食事は価格マスタ未実装。商店街テーマを選んだ場合のみ食事候補を表示し、予算とは照合しない。
- 詳細は [outdoor-heritage.md](outdoor-heritage.md)。

## v0.5 訪日客向けディスカバリー
- `src/inbound.mjs`: source URL / review URL / evidence level / mapQuery / 注意事項 をもつ編集用候補マスタ。
- `index.html`: 訪日客タブ、カテゴリフィルタ、口コミへの外部リンクと根拠ラベル。
- 本番でGoogle Places APIに移行するときはAPI利用規約・適切な帰属・秘匿キー・データ保持条件を先に確認。ライブ口コミと現在の編集メモを混同しない。

## v0.6 公式カメラとGoogle Mapsリンク検索
`src/visit-tools.mjs` がカメラ公式URLと検索プリセット、`buildFujiMapsSearch()` を保持。`index.html` の tools 画面は外部サイトへリンクアウトし、画像取得やAPIキー不要のMVPとして実装する。サイト全体の参考比較は参照先を直接取得できなかったため、2つの明示機能のみ対応。[詳細](live-cameras-maps.md)。

## v0.7 SNS成長デモの設計
`growth.html`（全役割タブ）＋`src/growth-app.mjs`（UI）＋`src/growth-demo.mjs`（固定サンプルデータ、セグメント集計、UTMリンク生成）。旅行者の本体画面からリンクアウト。操作ログはブラウザのlocalStorageで模擬記録し架空集計と混ぜない。実計測のアーキテクチャ、属性の扱い、データ取得と同意、API要件は [docs/inbound-growth.md](inbound-growth.md) を参照。

## v1.2 多地域切替の設計
- `src/regions.mjs` が地域ID、旅程候補/出典/地図地点、地域名のローカライズを管理。
- `src/region-i18n.mjs` は4新地域のタイトルと短い説明の初期5言語対応。
- `index.html` の `state.area` と `activeSpots()` により旅程生成・探索を地域限定、`area` URLとlocalStorageが地域を保持。地域切替時にプランをリセット。
- `growth.html?role=regions` は準備状況・新地域への入口。管理者に富士市以外の実データや架空予約を混在させない。
- [運用設計](multi-region.md)。

## v1.3 天候と第一想起の優先表示
- `src/region-weather.mjs`: 12地域の代表屋外/雨天代替/ローカルホスト体験構想、`leadAttraction` と `chooseWeatherCandidates`。
- `src/regions.mjs`: 12地域マスタ、追加の21スポットと屋内代替を登録。全て予約未接続。
- `src/logic.mjs`: 希望体験を旅程内で優先表示する `highlightIds` を追加、雨天では既存ガードにより屋外を除外。
- `index.html`: 地域カード、天気と滞在時間の切替、屋外/雨天スポット2カード、地元ホストの外部デモリンク。
- 詳細は [weather-first-regions.md](weather-first-regions.md)。
