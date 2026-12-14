---
title: "Claude Code 週次まとめ（12/8〜12/12） — サンドボックスから保存済みログインが見えなくなり、Claude Desktop は12/17に4設定の受け付けを終了する"
tool: "claude-code"
toolLabel: "Claude Code"
date: 2026-12-14
sourceUrl: "https://raw.githubusercontent.com/anthropics/claude-code/main/CHANGELOG.md"
summary: "2026-12-08 から 12-12 の Claude Code（2.1.339 / 2.1.340 / 2.1.341 / 2.1.345 / 2.1.346）をまとめる。対応が必要なのは5点。サンドボックス化されたコマンドが保存済みの SSH・クラウドログインを既定で読まなくなり、サンドボックス内の git push や aws が許可なしでは通らなくなった。Claude Desktop は 2026-12-17 に chatTabEnabled を含む4設定の受け付けを終了する。accept edits モードは mv を毎回確認するようになり、headless・background・スケジュール実行では allow ルールが必要になった。claude mcp get は秘密値を [REDACTED] にするため、読んでいたスクリプトが壊れる。Windows で PreToolUse フックがバックスラッシュを二重化していた構成は、rm が誤ったファイルを削除しうるため削除が必要である。auto mode の組み込み安全チェックの終了予告も入った。"
description: "2026-12-08〜12-12 の Claude Code のパッチをまとめて振り返る。サンドボックスからの資格情報の切り離し、auto mode の検査範囲の拡大、企業向けサインインの追加、OpenTelemetry の拡充が中心。"
impact: "サンドボックスを有効にしている環境は、保存済みの SSH 鍵やクラウド資格情報が既定で読めなくなった点を最初に確認してください。sandbox.filesystem.allowRead で個別に許すか、sandbox.credentials.preset を none にします。Claude Desktop を組織で配っている場合は 2026-12-17 までにゲートウェイの起動時警告が指す4設定を棚卸ししてください。headless や scheduled task を accept edits モードで回している構成は Bash(mv *) の allow ルールが必要です。claude mcp get の出力を読むスクリプトと、Windows のバックスラッシュ二重化フックは今週中に直してください。"
tags: ["claude-code", "weekly-rollup", "権限管理", "サンドボックス", "資格情報", "企業管理", "auto-mode", "harness-engineering"]
status: "candidate"
relatedKnowledge: []
draft: false
---

## 今週の要点

**単独のセキュリティアドバイザリはありません。放置すると壊れるものが5つです。**

1. **サンドボックス化されたコマンドが、保存済みの SSH・クラウドログインを既定で読まなくなりました (2.1.341)。** 個別に許すには `sandbox.filesystem.allowRead`、全部許すには `sandbox.credentials.preset` を `"none"` にします。許可を書かない限りサンドボックス内の `git push` や `aws` は通りません。**Claude Desktop では適用が一時停止されており、製品によって効き方が違います。**
2. **Claude Desktop が 2026-12-17 に4設定の受け付けを終了します (2.1.340)。** `chatTabEnabled` を含み、該当するとゲートウェイが起動時に警告します。**残り3日。**
3. **accept edits モードが `mv` を毎回確認します (2.1.340)。** headless・background・スケジュール実行では `Bash(mv *)` のような allow ルールが必要で、無人実行はここで止まります。
4. **`claude mcp get` が秘密のヘッダー値と環境変数を `[REDACTED]` にします (2.1.346)。** `Authorization` トークンを読むスクリプトは値を受け取れません。
5. **Windows で `PreToolUse` フックがバックスラッシュを二重化していた構成は削除してください (2.1.341)。** 2.1.340 以降は不要で、**残すと `rm` が誤ったファイルを削除しうる**と公式が明記しています。

加えて、**auto mode の組み込み安全チェックの終了予告**と、ツール入力を書き換えるフックの扱いが変わる警告が入りました (2.1.339)。

## 変更一覧

**資格情報とサンドボックス** — サンドボックスは Claude Code 自身のプログラムを読み取り専用に保つため、プロジェクトが Claude Code や Agent SDK を入れている場合 `npm ci` はサンドボックス外で実行します。Linux では**（破壊的）システムの `bwrap` と `socat` を優先起動**します (2.1.346)。管理設定の `sandbox` に無効な値があると、無視されず起動を止めることがあります (2.1.345)。

**auto mode の検査範囲** — サンドボックス化された Bash も他と同様に検査され、`sandbox.autoAllowBashIfSandboxed` では承認されません。スキル・コマンド・エージェントのフックからの承認は無視され、設定とプラグインのフックだけが承認できます (2.1.345)。

**企業管理とサインイン** — 努力レベルを固定する `lockedEffortLevel`、Vertex AI の Google サインイン (2.1.340)、Workforce Identity と Foundry の Entra ID サインイン (2.1.345)。**Workforce Identity の管理者は、利用者の更新前に `/gateway-sign-in/callback` で終わるリダイレクトアドレスを IdP へ登録しないとサインインできません。** ほかに `customHeadersHelper` (2.1.341) と `managed.require_loaded_settings` (2.1.340)。

**可観測性** — OpenTelemetry に `canonical_model`、リクエストごとのコスト、コンテキスト長が入りました (2.1.345)。**失敗したターンの status が error になるため、これを数えているダッシュボードとアラートは確認が必要です** (2.1.346)。

**操作と修正** — `/release-notes` が `/changelog` になり（旧名も有効）、`/workflows` で失敗したワークフローを `p` で再開できます。**Node.js 18 / 20 の `npm install` が6月の 2.1.197 を入れていた不具合も直りました** (2.1.345)。

## 拾わなかったもの

5版で修正が900件を超え、大半は VS Code 拡張とクラウドセッションの修正、メモリと起動速度の改善です。self-hosted runner にも破壊的変更が7件以上あるため、該当する構成は更新前に公式を直接確認してください。

- [anthropics/claude-code CHANGELOG](https://raw.githubusercontent.com/anthropics/claude-code/main/CHANGELOG.md)
