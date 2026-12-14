# 受託営業担当（sales）の shogo-works での差分

ai-business-os の `30_実行部隊/sales_受託営業担当.md` を、shogo-works（shogoworks.com）の文言で使うときの差分。共通の意図と基準（1〜3層）は上書きしない。

## 書く場所

- サービスの紹介：`src/data/services.ts`（一覧と各サービスの詳細）。表示は `src/pages/services.astro` と `src/pages/services/[id].astro`
- 出品先へのリンク：`src/data/platforms.ts`
- プロフィール：`src/pages/about.astro`、経歴は `src/data/career.ts`
- 検索エンジン向けの人物情報：`src/data/person.ts`（画面には出さない）
- 事例・実績：`src/data/cases.ts`、`src/data/portfolio.ts`、`src/data/builds.ts`

## このアプリ固有の決まり

- 変える前に `docs/SPEC.md` を読む。ビジュアルは `docs/DESIGN.md` に従う
- データの文言を変えたらテストを先に直す（`AGENTS.md` の必須ルール）
- 公開は PR のマージで行う。main へ直接 push しない
