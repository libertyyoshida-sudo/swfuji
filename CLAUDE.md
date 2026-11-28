# Claude Code 開発ルール

まず `README.md`, `docs/requirements.md`, `docs/design.md`, `docs/implementation-plan.md`, `docs/decisions.md` を読む。

- 既存機能を調査し再利用。毎フェーズ小さなPRを提出。
- 先にGolden Test、最小実装、対象テスト、UI確認、全回帰、文書更新の順。
- デモ予約と実予約を絶対混同しない。DEMO番号と画面表記を保持。
- 架空施設、未確認営業、立入禁止の撮影地点、未確認在庫をAIが保証しない。
- AI秘密鍵/決済情報をフロントエンドに置かない。
- 撮影権/掲載許可、事業者の承認が得られるまで実データ扱いしない。
- 未決を `docs/decisions.md` に残し、フェーズの外側に勝手に着手しない。

次回の短い起動文:
「mainから新ブランチ。CLAUDE.mdとdocsを読み、Phase 1のみ実施。既存index.html/src/testsを再利用。Golden Test→最小実装→対象テスト→ブラウザ確認→全回帰→docs→PR。実決済・実予約・LLM接続には着手しない。変更ファイル/テスト結果/未決を報告。」

## Growth Studioフェーズの開発注意
`docs/inbound-growth.md` を読み、デモの架空データを実測と混同しないこと。旅行者/事業者/管理者の権限とデータ可視範囲は本番化時にサーバー側で分離する。APIキーはフロントに置かず、SNS自動投稿や実予約は運用契約・利用規約と同意検証後に別フェーズ。

## 地域横展開
地域追加は `docs/multi-region.md` を読み、地域/スポットIDと旅程・地図クエリを共通化すること。富士市のデモ予約・ダミー属性は他地域へコピーしない。サイトの `?area=` と各種localStorageの既存利用に注意。

## 天候に左右されない12地域旅程
次期改修時は `docs/weather-first-regions.md` と `src/region-weather.mjs` を先に読み、屋外第一想起と雨天代替候補のIDが実在することを必ずテストする。host idea は実在ホストを意味しない。
