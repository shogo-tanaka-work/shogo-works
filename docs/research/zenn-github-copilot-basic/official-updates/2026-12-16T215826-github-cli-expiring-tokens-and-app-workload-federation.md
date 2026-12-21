---
date: 2026-12-16
title: "GitHub CLI の新規サインインが既定で短命トークンに、GitHub App は Actions の OIDC を資格情報として信頼できる"
service: "GitHub Copilot / GitHub Platform"
source: https://github.blog/changelog/2026-12-16-github-cli-expiring-tokens-by-default-for-new-logins-ga/
fetched_at: 2026-12-21T10:10:00+09:00
published_at: 2026-12-16T21:58:26Z
date_precision: timestamp
category: enhancement
---

# 資格情報の持ち方が2か所で変わった

## 公式内容の日本語要約

**GitHub CLI 2.108 以降、`gh auth login`（ブラウザの OAuth device flow）が既定で短命 OAuth アクセストークンを要求する。** 既存の資格情報は自動では切り替わらないため、公式は `gh auth logout` → `gh auth login` の実行を強く推奨している。`--expiring` フラグは非推奨になった。Git over HTTPS では `gh auth setup-git` で CLI を credential helper に設定する（Git 2.46 以降推奨）。

**注意点として、スクリプトや拡張がトークンを必要とする場合は、キャッシュせず都度 `gh auth token` で取得する。** CLI は自身が管理するトークンを更新するが、スクリプトが保存済みのコピーは更新できない。短命トークンは github.com / ghe.com / GHES 3.23 以降で利用でき、それ以前の GHES では非期限トークンへフォールバックする。非期限トークンが必要な場合は `gh auth login --no-expiring`、または設定の `expiring_credentials` を `disabled` にする。

**GitHub App 側では、Actions ワークフローの OIDC トークンを federated credential として使える workload federation が公開プレビューになった。** App の秘密鍵を Actions secrets に置いて回す必要がなくなる。利用手順は、組織オーナーまたは App マネージャーが workload federation ポリシー（リポジトリ・ワークフローファイル・ブランチ・イベント種別を指定）を作り、ワークフロー側で `actions/create-github-app-token` v3.5.0 以降を使い `client-id` を渡して `private-key` を省き、`id-token: write` を付与する。ポリシーは1 App あたり最大10件で、1ポリシーが信頼するのは1リポジトリ・1ワークフローファイル・1ブランチ。移行後は静的な秘密を Actions secrets から削除する。対象は所有組織にのみインストールできるプライベート App と、同組織内のワークフロー。

## 影響範囲

- 対象ユーザー: `gh` をスクリプト・CI から使っている全員、GitHub App の秘密鍵を Actions secrets に置いている組織
- 対象プラン: github.com / ghe.com / GHES 3.23 以降
- API / UI / 管理者機能: `gh auth` 系、GitHub App の workload federation ポリシー

## 教材化メモ

- 「トークンをキャッシュしているスクリプトが壊れる」のが実害。期限はないが、新規サインインから既定が変わるため気づきにくい。
- 本リポジトリの運用も `gh` をスクリプトから呼ぶため、該当しうる。

## 原文確認

- 公式見出し: GitHub CLI: Expiring tokens by default for new sign-ins / GitHub Apps now trust Actions workflows as credentials
- 公式URL: https://github.blog/changelog/2026-12-16-github-cli-expiring-tokens-by-default-for-new-logins-ga/
- 公式URL: https://github.blog/changelog/2026-12-18-github-apps-now-trust-actions-workflows-as-credentials/
- 原文全文は公式ページで確認してください。
