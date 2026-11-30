# SW富士 Backend Architecture v0.1（2026-11-30）

> STATUS: PROPOSED / 設計のみ。Neon・Workers・認証・Private repositoryはまだ構築していない。
> この文書は **公開してよい境界仕様**。バックエンドの実装、デプロイ設定、鍵、接続文字列、本番データ、管理運用資料は新規 **Private** リポジトリに置く。

## 1. 目的・原則

世界249国・地域の国選択、全国47都道府県・登録済市町、深いローカル観光検索、旅行プラン、スポーツ、ホスト構想を段階的にDB化する。
既存公開GitHub PagesのMVPを止めず、読み取りカタログAPIから移行する。
GitHub Privateは**ソースコードのアクセス制御**であり、API・DBが自動的に非公開になる意味ではない。API公開面は認証・認可・検証・レート制限を要する。
セキュリティ実装を「Privateであること」だけに依存しない。

設計の唯一の正本：
- 現在の静的カタログは src/world.mjs、src/prefectures.mjs、src/regions.mjs、src/sports.mjs、src/host-profiles.mjs、src/area-search.mjs。
- 旅程アルゴリズムは src/logic.mjs、予約料金の既存デモ計算は src/booking-model.mjs を**参照**する。ロジックを初回移行で二重実装しない。
- 将来DB移行後は、正式公開データに限りNeonを正本とする。移行期間中に公開データをフロントの静的ファイルとAPIで競合更新しない。

## 2. アーキテクチャ

~~~text
Browser (GitHub Pages: public swfuji, ?area=...&lang=...)
       |
       | HTTPS fetch (public read requests; later authenticated mutations)
       v
Cloudflare Workers REST API (separate private source repository)
   |-- request schema validation / pagination / rate limits
   |-- origin allowlist (CORS is NOT authentication)
   |-- identity validation + route policy + area-scoped authorization
   |-- catalog publishing / trace ID / sanitized structured logs
   |-- server-only Neon connection credential
       |
       | TLS, limited-privilege application DB role
       v
Neon PostgreSQL (production / staging / development separated)
   |-- public-facing published catalog
   |-- editorial review records and source provenance
   |-- optional later identity/host/booking tables (private)
~~~

**分離リポジトリ**
- 現行: libertyyoshida-sudo/swfuji（Public、GitHub Pagesを継続）
- 作成予定: libertyyoshida-sudo/swfuji-backend（**Private必須**、所有者のみアクセスを初期値）
- API名例: api.swfuji.example（独自ドメイン未決）またはWorkers既定URL。CORS allowlistには実サイトのHTTPS originを登録。
- WorkersでTypeScriptを実行し、Neonのサーバーレス対応ドライバまたは標準互換の接続方法を使う。実装時に最新SDKの対応バージョン・TLS・実行環境を検証する。
- Cloudflare Workers採用を設計案として固定。Neon Functionsに移行する場合はADRで比較し、二重のAPIを本番に持たない。
- 機密値はCloudflare Secrets / GitHub Actions secretsを使用し、wrangler.toml・コード・公開環境変数・GitHub Pages・ログに絶対記載しない。
- NeonのDBプロジェクト/リージョン・認証プロバイダー・バックアップ要件はアカウント作成後に確定。

## 3. 境界と段階的移行

| 時期 | フロントエンド | バックエンド | 禁止事項 |
| --- | --- | --- | --- |
| Phase 0（設計） | 現状維持 | 設計文書のみ | 秘密値の登録、現行DEMOと実予約の混同 |
| Phase 1（基盤） | 現状維持 | Private repo、Worker、Neon staging、/healthz とGET catalog | 本番予約・決済・ホストPII収集 |
| Phase 2（カタログ） | feature flag付きAPI読み出し・静的フォールバック | 国・地域・翻訳・スポット・スポーツのread API | 未検証コンテンツの公開承認 |
| Phase 3（CMS・認証） | 管理者画面別導線 | 認証・編集申請・承認・監査、エリア別権限 | ロール判定をJS表示だけに依存 |
| Phase 4（ホスト） | ホスト検索 | KYC委託/本人同意/公開プロフィール/公開ゲート | ID画像・顔写真の無許可公開 |
| Phase 5（予約） | 実予約は法務・事業者連携完了後だけ | 実在庫、冪等性、取消、通知、決済連携 | DEMOを予約成立や支払済みとして流用 |

Phase 1でフロントに必要な変更は「APIベースURL（公開値）」と読取りproviderのみ。API障害時は元の静的 search_only データに戻し、**偽の確定予約や古い在庫**を表示しない。
特に src/world.mjs の未検証検索候補と既存富士市デモをDBへインポートする際は、published へ自動昇格させない。

## 4. データ管理上の確約

1. 地域は階層・国コードで識別し、国/県/市の行政区分は国によって異なるため固定3階層にしない。
2. 既存の外部識別子（例: fuji, pref-shizuoka, world-bd, world-bd-srimangal）を壊さず、内部UUIDと別管理。
3. 翻訳は言語コード・審査状態・原文を持ち、機械翻訳だけでは verified を付けない。
4. 検索アイデアは search_only。施設営業・在庫・許認可・安全・写真権利を別フィールドで明示する。
5. デモのサンプル評価、予約、ホスト、料金は本番の真実のデータとして移植しない。
6. 個人データは利用目的/保存期間/同意/消去フローを確定するまで収集しない。
7. 将来のAI生成文章は公開承認済みspot IDの集合に照合し、未確認候補を「予約可」にしない。
8. 地域編集者は担当エリアの範囲でのみ変更可。DBとAPIの双方で認可する。

## 5. 文書体系とPrivate移行先

- [データモデル](backend-data-model.md)
- [API・認証・セキュリティ](backend-api-security.md)
- [フェーズ別実装・検証](backend-delivery-plan.md)
- 現行仕様: [multi-region](multi-region.md)、[design](design.md)、[booking-community-model](booking-community-model.md)、[decisions](decisions.md)

Private repo作成時には、この公開設計書を docs/reference として参照し、実際の migrations、APIコード、環境構成、運用runbook、セキュリティレビュー記録をPrivateに保管する。公開仕様で秘匿を要する詳細が発生した場合は公開側で更新しない。

## 6. 外部一次資料（技術選定）

- Neon: https://neon.com/docs
- Neon branching: https://neon.com/branching
- Cloudflare Workers secrets: https://developers.cloudflare.com/workers/configuration/secrets/
- Cloudflare Workers settings: https://developers.cloudflare.com/workers/wrangler/configuration/
- GitHub Actions secrets: https://docs.github.com/en/actions/security-for-github-actions/security-guides/using-secrets-in-github-actions

## 7. 保留判断

- Private repo作成権限/手段（この連携ではGitHub repository createが利用できず、別途作成が必要）
- Neon project と dev/staging/prod、東京リージョンのプラン提供・月額利用条件
- 本番のAuth実装（Managed Better Auth採用を第一候補、セッションのクロスサイト動作を実機検証）
- 実予約/代金回収主体/旅行業法/国外旅行者のプライバシー法制/税務
- KYC委託先、顔写真・本人確認に関する保管制限
- UIの完全12言語対応・現地語校閲・通貨と気候の表示仕様
