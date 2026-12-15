# 運用保守担当（operator）の shogo-works での差分

ai-business-os の `30_実行部隊/operator_運用保守担当.md` を、shogo-works で使うときの差分。共通の意図と基準（1〜3層）は上書きしない。

## 定期実行

- `weekly-ai-news-rollup` スキルを、クラウド routine が毎週月曜 9:30（日本時間）に動かす（`.agents/skills/daily-ai-update-monitor/references/source-catalog.md`）。結果は `docs/research/weekly-ai-updates/YYYY-MM-DD.md` と、`feat: YYYY-MM-DD AIニュース週次チェック（…）` の PR になる
- `daily-ai-news-pipeline` スキルは、直近24時間の公式更新を調べて記事にし、`feat: YYYY-MM-DD AIニュース日次チェック（…）` の PR を作る。結果は `docs/research/daily-ai-updates/` に残る

## 見るところ

- 開いたままの routine の PR。main は PR 必須なので、マージされないと記事が公開されない。溜まっていたら、古い順に知らせる
- PR 本文の「取得失敗:」の行。同じ情報源が何回も続けて失敗しているときは、`.agents/skills/daily-ai-update-monitor/references/research-learnings.md` に原因の記録がないか先に見る
- 週次の結果ファイルの日付の抜け。月曜の分が無ければ、routine が止まっている
- CI（`.github/workflows/ci.yml`）は main への push と PR で test・check・build を流す。落ちた PR はマージしない

## やらないこと

- routine の PR を、人の確認なしにマージする・閉じる
- 失敗した情報源を、確かめずに一覧（`source-catalog.md`）から外す
