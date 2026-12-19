---
title: "Claude の auto mode は 2027-02-16 からサーバー側チェック必須に — Claude Code 2.1.345 以上・ゲートウェイ・CI・自己ホストランナーの確認期限"
tool: "claude"
toolLabel: "Claude"
date: 2026-12-18
sourceUrl: "https://claude.com/changelog/auto-mode-changes-february-16"
summary: "Anthropic は 2026-12-18、2027-02-16 から auto mode にサーバー側の安全チェックが必須になり、クライアント側チェックは動かなくなると告知した。継続利用には、Claude Code 2.1.345 以上と Claude Desktop 19.9903.1 以上への更新、LLM ゲートウェイがリクエストとレスポンスを変更せずに Claude モデルへ通すこと、`claude -p` を使うスクリプトと CI の更新（Agent SDK は TypeScript 0.3.345 以上、Python 0.2.192 以上、GitHub Actions は @v1 または v1.0.298 以上）、自己ホストランナーでの CLAUDE_CODE_AUTO_MODE_SERVER=0 の削除が必要になる。対応しない場合、auto mode が使えなくなり、CI やランナーが明確なエラーなしに失敗することがある。"
description: "auto mode の仕様変更の期限、対象別の対応、ゲートウェイ利用組織の確認点を整理する。"
impact: "期限は2027-02-16（18:00 UTC）。auto mode を CI・自己ホストランナー・社内ゲートウェイ経由で使っている組織は、明確なエラーなしに失敗する可能性があるため、棚卸しと更新が必要。"
tags: ["claude", "claude-code", "auto-mode", "deprecation", "gateway", "ci", "admin"]
status: "candidate"
relatedKnowledge: []
draft: false
---

## 要約

Anthropic は 2026-12-18、Claude の changelog で **auto mode の変更**を告知しました。**2027-02-16 から、auto mode にはサーバー側の安全チェックが必須**になり、**クライアント側のチェックは動かなくなります**。更新や確認をしない場合、auto mode が使えなくなるだけでなく、スクリプト、CI ジョブ、ランナーが**明確なエラーなしに失敗する**場合があると公式は注意しています。

関連ドキュメントによれば、Claude Code 内蔵の安全チェックの終了時刻は **2027-02-16 10:00 太平洋時間（18:00 UTC）**です。

## 何が変わったか / 何をすべきか

対象ごとの対応は次のとおりです（公式の記載に基づく）。

| 対象 | 必要な対応 |
| --- | --- |
| Claude の各製品 | **Claude Code 2.1.345 以上**、**Claude Desktop 19.9903.1 以上**へ更新 |
| LLM ゲートウェイ / プロキシ | リクエストとレスポンスを**変更せずに通し**、Claude モデルへルーティングする |
| スクリプト・CI | `claude -p` を使う箇所の Claude Code を更新。Agent SDK は TypeScript **0.3.345 以上**、Python **0.2.192 以上**。GitHub Actions は `@v1` または **v1.0.298 以上** |
| 自己ホストランナー | Claude Code **2.1.345 以上**へ更新し、`CLAUDE_CODE_AUTO_MODE_SERVER=0` を**削除**（残すと操作がブロックされる） |

さらに、2027-02-16 以降は `CLAUDE_CODE_AUTO_MODE_SERVER=0` のような「サーバー側チェックを無効にする設定」が、2.1.345 以上の Claude Code では**効かなくなります**。

ゲートウェイ向けの詳細ドキュメント（Claude Desktop 向け）では、ゲートウェイが次の要素を**そのまま通す**必要があると説明されています。

- リクエストの `anthropic-beta` ヘッダーの `dangerous-tool-use-2026-09-03` の値
- リクエスト本文の最上位にある `safeguards` フィールド
- レスポンス側の `safeguard_results` と、各 `tool_use` ブロックの `id`

Amazon Bedrock へ転送するゲートウェイでは、Converse API はこの確認を通さないため、InvokeModel 形式（ベータ値を `anthropic_beta` 本文フィールドへ入れる）か、Messages API 互換のエンドポイントを使う必要があります。なお `safeguards` には、フォルダパス、ユーザー名、Git の状態などが含まれ、ゲートウェイがリクエスト本文を記録している場合は**これらもログに残ります**。

## 業務インパクト（一般企業向け）

**期限は約2か月後です。** 特に影響が出やすいのは次の組織です。

1. **LLM ゲートウェイ（社内プロキシ、LiteLLM 型の中継など）を挟んで Claude Code / Desktop を使っている組織。** ゲートウェイが `safeguards` などを落とす、または書き換えると、サーバー側チェックが成立しません。**ステージングで1台に auto mode を有効にして検証する**手順が公式にあります（診断レポートの `cli_api_auto_mode_server_check` ログで確認）。
2. **CI や定期ジョブで `claude -p` を使っている組織。** 失敗が「明確なエラーなし」で出る場合があるため、**使用箇所の棚卸しが先**です。GitHub Actions の固定バージョン（`@v1` 以外で古いタグ固定）に注意してください。
3. **自己ホストランナー運用の組織。** `CLAUDE_CODE_AUTO_MODE_SERVER=0` を設定したままだと、アクションがブロックされます。

**プライバシー面の判断**も必要です。サーバー側チェックを有効にすると、セッションの詳細（フォルダパス、ユーザー名、Git の状態）がゲートウェイとモデル提供元へ送られます。提供元・ゲートウェイでこれらを扱ってよいか、ログの保存先と保持期間を含めて確認してください。

**対応が間に合わない場合の退避策**として、公式ドキュメントは Claude Desktop で「Allow Auto mode（`autoModeEnabled`）」をオフにして auto mode 自体を外す方法を示しています。

## 副業・個人活用視点

**個人で Claude Code を使う場合の対応はシンプルです。** 最新版へ更新し、`claude -p` を使う自作スクリプトや GitHub Actions のバージョン指定を確認してください。バージョン固定している案件リポジトリが見落としやすいポイントです。

**受託で顧客の CI や社内ゲートウェイに Claude Code を導入している場合は、期限が納品後に来る**ことになります。導入ドキュメントに「2027-02-16 までに必要な更新」を一行入れておくと、運用開始後のトラブル対応を減らせます。

## 関連リンク

- Claude changelog（Auto mode changes on February 16, 2027）: https://claude.com/changelog/auto-mode-changes-february-16
- Claude ドキュメント（Auto mode checks on an LLM gateway）: https://claude.com/docs/third-party/claude-desktop/gateway-auto-mode
