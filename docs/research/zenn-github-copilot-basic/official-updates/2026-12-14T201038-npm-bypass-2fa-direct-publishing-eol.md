---
date: 2026-12-14
title: "npm が bypass-2FA トークンでの直接公開を 2027-02-28 に終了"
service: "GitHub Copilot / npm"
source: https://github.blog/changelog/2026-12-14-npm-ending-bypass-2fa-direct-publishing-feb-28-2027-whats-next-ga/
fetched_at: 2026-12-21T10:10:00+09:00
published_at: 2026-12-14T20:10:38Z
date_precision: timestamp
category: incident
---

# npm: bypass-2FA GAT の直接公開が 2027-02-28 に終了

## 公式内容の日本語要約

npm は 2027-02-28 を目標に、2段階認証を回避する granular access token（GAT）による直接公開を終了する。発効時点で、直接公開権限を持つ bypass-2FA GAT は npm 側が自動的に失効させる。

CI から直接公開を続けたい場合は trusted publishing（OIDC）へ移行する。あるいは staged publishing 用に新しい bypass-2FA GAT を作り、リリースごとにメンテナが2段階認証で承認する運用へ切り替える。2段階認証を伴う直接公開は引き続き利用できる。

## 影響範囲

- 対象ユーザー: npm パッケージを CI から公開しているメンテナ（利用者側の `npm install` には影響しない）
- 対象プラン: 全プラン
- API / UI / 管理者機能: リリースワークフローの認証方式

## 教材化メモ

- 期限つきの資格情報廃止。残日数は本サマリー作成日（2026-12-21）から **69日**。
- 「コマンドを変えるだけでは移行完了ではない（失効予定のトークンが残る）」点が要点。

## 原文確認

- 公式見出し: npm to end direct publishing with bypass-2FA tokens
- 公式URL: https://github.blog/changelog/2026-12-14-npm-ending-bypass-2fa-direct-publishing-feb-28-2027-whats-next-ga/
- 原文全文は公式ページで確認してください。
