# 富士山定点カメラとGoogleマップ検索（MVP v0.6）

## 範囲
- 富士山定点カメラの一覧：富士市役所、清水港、富士宮、御殿場。いずれも自治体の公式公開ページへの外部リンク
- Googleマップ検索：任意キーワード入力・カテゴリ別プリセット・日本語/英語/韓国語/中国語（簡体/繁体）言語パラメータ
- ホームと上部ナビゲーションから「🗻 ライブ・地図」画面に移動
- 既存のGoogleマップ旅程経路、スポット単位の検索、予約デモはそのまま維持する

## 意図と制約
ユーザー指定の参考サイト `https://fuji-beyond-itaya.itashou21.chatgpt.site/` は実装時にブラウザ取得できず、そのサイト全体の機能・UIの同一性は確認できていない。「富士山定点カメラ」「Google Maps検索連動」と明示された機能のみ、既存MVPの設計に合わせて新規実装した。

カメラの画像・動画は当アプリに複製・保存・スクレイピング・リバースプロキシ・埋込表示をしない。公開元へのリンクを開き、映像の権利/更新/閲覧可否は公開元に従う。ライブカメラの実際の画像更新時刻・山の視認性をこちらで判定していない。

Google Maps検索は `https://www.google.com/maps/search/?api=1&query=...` を新しいタブで開く。Google Maps JavaScript/Places APIやGoogle APIキーは利用しない。検索結果に表示される口コミ、店舗情報、営業時間、場所、経路、安全性等はGoogleまたは店舗側の情報であり、保証・検証していない。位置情報の端末権限は取得しない。検索キーワードはユーザーが明示的に検索ボタンを押したときのみGoogleマップへ送信される。

## カタログ
`src/visit-tools.mjs`：`cameras` と `mapSearchPresets`、`buildFujiMapsSearch()`。今後の多地域展開ではカメラ情報を地域マスタとして切り出し、利用条件・URL有効性・更新日等を定期検証する。

## テスト
- `tests/visit-tools.test.mjs`: 公式URL、Google Maps URLの組み立て、クエリ エンコード、無効入力
- `tests/html-syntax.test.mjs`: インラインモジュールの構文確認
- GitHub Actions Pages: `node --test tests/*.test.mjs`

## 参照情報
- 富士市 富士山ライブカメラ： https://www.city.fuji.shizuoka.jp/1005330000/p007780.html
- 静岡県 富士山ビュー： https://www.pref.shizuoka.jp/fujisanview/1044916.html
- 静岡県 清水カメラ： https://www.pref.shizuoka.jp/fujisanview/shimizuko/index.html
- Google Maps URLs： https://developers.google.com/maps/documentation/urls/guide

## 次期開発
定点画像の埋込は各自治体の利用許諾を得てから判断。複数カメラ画像から実際の富士山視認性をAI判定する際は、画像使用権、検出精度、更新頻度、欠損時の表示、費用を別途設計。Google Places API検索は利用規約・課金/認証/キャッシュの要件確認後に別フェーズで扱う。
