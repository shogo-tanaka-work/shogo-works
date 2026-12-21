---
date: 2026-12-18
title: "n8n: stable が 3.5.6 → 3.6.8 へ、beta に 3.7 系（サービスアカウント・ガードレール）"
service: "n8n"
source: https://github.com/n8n-io/n8n/releases
fetched_at: 2026-12-21T10:30:00+09:00
published_at: 2026-12-18T10:12:00Z
date_precision: timestamp
category: release
---

# n8n 2026-12-14〜12-18 のリリース

## 公式内容の日本語要約

窓内（2026-12-14〜12-18）に 22 版が出た。moving tag は **`stable` → 3.6.8**（前週 3.5.6）、**`beta` → 3.7.4**、**`v2` → 2.50.16**。

- 3.6 系（stable 入り）: 3.6.2(pre) / 3.6.3(pre) / 3.6.4 / 3.6.5 / 3.6.6 / 3.6.7 / 3.6.8
- 3.5 系: 3.5.7 / 3.5.8
- 3.7 系（beta）: 3.7.0(pre) / 3.7.1(pre) / 3.7.2(pre) / 3.7.3(pre) / 3.7.4(pre)
- 2.50 系: 2.50.10 / 2.50.11 / 2.50.12 / 2.50.13 / 2.50.14 / 2.50.15 / 2.50.16
- 1.123 系（backport）: 1.123.108 / 1.123.109 / 1.123.110 / 1.123.111

3.6.8 自体は Formstack Trigger の webhook 登録（handshake key）修正と、Docker イメージの Node.js 26.15.1 化のみ。**今週の実質的な中身は 3.7.0（12-15、pre-release）に集中している。**

3.7.0 の主な追加: AI Assistant のモデルプロバイダに Amazon Bedrock / Google Vertex AI / Microsoft Foundry、Bedrock 上の Claude での prompt caching と thinking、アプリへリソースを紐付ける前の承認プロンプト、OpenTelemetry のスパンエクスポート。Agents / Core では Ollama 対応、**モデル呼び出しの前後に挟むガードレール**、実行ごとの監査イベント、**公開エージェントをサービスアカウントとして実行**、Slack チャットのアクセス制御。**サービスアカウントの作成・一覧・更新・無効化・削除と資格情報管理、client-credentials ログインが API から可能になった。** 統制面ではインスタンス実行数の上限ポリシー、昇格レビュー設定、監査ログのストリーミング。

**公式に breaking changes の節は無いが、影響しうる削除が2件ある**: エディタのレガシー式フォールバックの削除と、インスタンスからの `defaultProjectMaxExecutions` の削除。

セキュリティに関わる修正（公式に専用節は無く、タイトルからの判断）: カスタムデータで自分のキーのみ照合し `__proto__` を拒否（プロトタイプ汚染対策）、エラーを含む HTTP 200 の OAuth2 トークン応答を拒否、カスタム ID 未許可時に呼び出し側指定のワークフロー ID を制限、cron 式の複雑度上限と cron-parser 更新、**Google Gemini の API キーをクエリパラメータからヘッダーへ移動**、サービスアカウントのログイン監査、依存更新（mysql2 / alasql / brace-expansion / domutils / mssql / tedious）。

## 影響範囲

- 対象ユーザー: セルフホストで 3.5 系から 3.6 系へ上げる運用者、3.7 beta を検証する運用者
- 対象プラン: Community / Enterprise
- API / UI / 管理者機能: サービスアカウント API、ガードレール、監査ログ

## 教材化メモ

- **`stable` タグが 3.5 系から 3.6 系へ動いた**のが今週の実務上の要点。`stable` を追う構成は minor をまたいで上がる。
- 3.7 系の「サービスアカウントとしてエージェントを実行」「モデル呼び出しの前後のガードレール」は、他社の同時期の動き（エージェントが誰の権限で動くか）と同じ方向。
- `docs.n8n.io` は本セッションから ENOTFOUND のため、release notes ページ側は未確認。

## 原文確認

- 公式URL: https://github.com/n8n-io/n8n/releases
- 公式URL: https://github.com/n8n-io/n8n/releases/tag/n8n%403.7.0
- 原文全文は公式ページで確認してください。
