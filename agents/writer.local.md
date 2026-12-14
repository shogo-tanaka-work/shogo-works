# 文章作成担当（writer）の shogo-works での差分

ai-business-os の `30_実行部隊/writer_文章作成担当.md` を、shogo-works の AI ニュース記事で使うときの差分。共通の人格と基準（1〜3層）は上書きしない。

## 手順の正本

- `.agents/skills/ai-news-publisher/SKILL.md`：日次の速報記事と教材化メモ
- `.agents/skills/weekly-ai-news-rollup/SKILL.md`：Claude Code・Codex の週次ロールアップ記事（Phase C）
- 選び方は `.agents/skills/ai-news-publisher/references/selection-rubric.md`、置き場所は `publishing-map.md`、計画の形は `output-format.md`

## 受け取るもの

- 情報収集担当が `docs/research/` に置いた日次・週次サマリーと詳細メモ

## 渡すもの

- 速報記事：`src/content/ai-news/<tool>/*.md`。「要約」「何が変わったか」「業務インパクト（一般企業向け）」「副業・個人活用視点」の4節を基本にする
- 教材化メモ：`src/content/ai-news-notes/<tool>/*.mdx`（`noteFor` 付き。公開記事には含めない）
- 既存の教材の前提が古くなるときだけ、`src/content/knowledge/ai-tools/<tool>/*.mdx` に最小限を追記する
- 1回の実行で記事にするのは最大4本
- 公開は PR のマージで行う。計画を出す前にコミット・push しない
