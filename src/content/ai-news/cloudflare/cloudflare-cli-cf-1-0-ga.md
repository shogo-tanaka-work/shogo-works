---
title: "Cloudflare CLI（cf）1.0 が GA：2,900 超のコマンドと cloudflare.config.ts を備えた既定 CLI に"
tool: "cloudflare"
toolLabel: "Cloudflare"
date: 2026-12-08
sourceUrl: "https://developers.cloudflare.com/changelog/post/2026-12-08-general-availability/"
summary: "Cloudflare CLI（cf）1.0 が一般提供になり、新規・既存を問わず全プロジェクトの推奨 CLI と位置づけられた。API スキーマから生成した 2,900 超のコマンド、型付きの cloudflare.config.ts、Vite 系ビルドと build-once-deploy-later の CI フローを備える。"
description: "cf は人間とコーディングエージェントの両方を想定し、API コマンドは JSON を標準出力、進捗や確認は標準エラーへ出す。Wrangler プロジェクトは1コマンドで移行できると公式は説明している。"
impact: "Cloudflare 上の開発・運用の入口が Wrangler から cf に移る。設定ファイルの形式とデプロイ手順が変わるため、既存プロジェクトの移行計画が必要になる。"
tags: ["cloudflare", "cli", "workers", "agents", "devtools"]
status: "candidate"
relatedKnowledge: []
draft: false
---

## 要約

Cloudflare は 2026-12-08、Cloudflare CLI「**cf**」の 1.0 を一般提供（GA）にしました。公式は `cf` を**新規・既存を問わず全 Cloudflare プロジェクトの推奨既定 CLI**と位置づけています。インストールは `npm install --global cf@latest`（yarn / pnpm も可）で、リリース候補版は `cf self-update` で更新できます。

## 何が変わったか

- 2,900 超のコマンドを、Cloudflare API のスキーマから自動生成して1つの CLI で提供
- API コマンドは構造化 JSON を標準出力、プロンプト・進捗・ページング情報を標準エラーへ出力。パイプや `jq`、コーディングエージェントからそのまま扱える。全 API コマンドが `--dry-run` に対応
- 探索系コマンド: `cf cli search`（自然文でコマンド検索、ログイン不要）、`cf schema`（パスとパラメータの確認）、`cf docs search`（端末から公式ドキュメント検索）
- `cloudflare.config.ts`: `wrangler.jsonc` / `wrangler.toml` の代わりに、型検査される TypeScript で設定を書ける。バインディングの型が推論され、`mode` / `isPreview` で環境差分を1つの関数にまとめられる
- ビルドとデプロイ: Cloudflare Vite プラグイン 2.0（Vite 8 / Rolldown）と連携。`cf init` でひな形生成、`cf build` が `.cloudflare/output/v1/` に成果物を作り、`cf deploy --prebuilt` が同じ成果物をデプロイする
- 既存の Wrangler プロジェクトは1コマンドで移行できると公式は説明している。Vite を使わない Worker は Wrangler のバンドラー（esbuild）でビルドされる

## 業務インパクト（一般企業向け）

最も大きいのは、**設定ファイルとデプロイ手順の標準が変わる**ことです。Cloudflare を使っている組織では、CI/CD、運用手順書、社内テンプレートが `wrangler` 前提で書かれていることが多く、「推奨既定」が `cf` になった以上、いずれ移行の判断が必要になります。

移行を急ぐ必要はありません。まずやるべきは棚卸しです。

- どのリポジトリが Wrangler 設定を持ち、どの CI が `wrangler deploy` を呼んでいるか
- 設定の環境差分（staging / production）がどう書かれているか。`cloudflare.config.ts` の `mode` による一本化が効くのはここ
- CI を「ビルド1回、成果物を再利用してデプロイ」に変えられるか。同じ成果物を検証環境と本番に流せるため、再現性が上がる

エージェントによる運用を考える組織には、`--dry-run` と JSON 出力、コマンド検索が特に効きます。エージェントに許可するコマンドを絞りやすく、実行前に何が送られるかを確認できるためです。

## 副業・個人活用視点

個人で Workers を使った開発や構築を請けているなら、新規案件のひな形は `cf init` に寄せておく価値があります。型付き設定により、設定ミスを納品前にエディタで潰せます。

既存案件の移行は、まず手元の小さなプロジェクト1つで試してください。移行コマンドの差分を確認し、デプロイが従来と同じ結果になるかを見てから、クライアント案件へ広げるのが安全です。

Claude Code などのエージェントに Cloudflare 作業を任せている場合、`cf cli search` や `cf schema` を参照させる運用にすると、コマンドの推測による失敗が減ります。ただし、エージェントに本番へのデプロイ権限を渡すかは別の判断です。`--dry-run` で確認する手順を挟んでから許可してください。
