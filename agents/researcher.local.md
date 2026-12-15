# 情報収集担当（researcher）の shogo-works での差分

ai-business-os の `30_実行部隊/researcher_情報収集担当.md` を、shogo-works の AI ニュース運用で使うときの差分。共通の意図と基準（1〜3層）は上書きしない。

## 手順の正本

巡回の手順は次のスキルに従う。この差分では繰り返さない。

- `.agents/skills/daily-ai-update-monitor/SKILL.md`：日次の巡回（直近24時間）
- `.agents/skills/weekly-ai-news-rollup/SKILL.md`：週次確認ソースの巡回（Phase B）
- `.agents/skills/daily-ai-news-pipeline/SKILL.md`：日次の調査から PR までの順序

## 見る情報源

- 一覧の正本は `.agents/skills/daily-ai-update-monitor/references/source-catalog.md`。日次巡回ソース・週次確認ソース・巡回対象から外したソースに分かれている
- 公式の Release Notes、Blog、Docs、GitHub Releases だけを使う
- `src/content.config.ts` の `aiNews.tool` に無いツールは記録しない

## 素材の置き先

- 日次サマリー：`docs/research/daily-ai-updates/YYYY-MM-DD.md`
- 週次サマリー：`docs/research/weekly-ai-updates/YYYY-MM-DD.md`
- 1件ごとの詳細：`docs/research/<tool-folder>/official-updates/YYYY-MM-DDTHHMMSS-<slug>.md`
- 書式は `.agents/skills/daily-ai-update-monitor/references/output-format.md`

## 渡し先

- 素材は文章作成担当（`agents/writer.local.md`）が記事にする
- 公開は PR のマージで行う。main へ直接 push しない
