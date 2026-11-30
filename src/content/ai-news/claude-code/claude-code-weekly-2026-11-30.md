---
title: "Claude Code 週次まとめ（11/23〜11/25） — 管理対象 marketplace の自動更新が11/30以降に既定化される"
tool: "claude-code"
toolLabel: "Claude Code"
date: 2026-11-30
sourceUrl: "https://raw.githubusercontent.com/anthropics/claude-code/main/CHANGELOG.md"
summary: "2026-11-23 から 11-25 の Claude Code（2.1.331 / 2.1.332）をまとめる。対応が必要なのは3点。managed settings の extraKnownMarketplaces に登録したプラグイン marketplace が、2026-11-30 以降のリリースで既定で自動更新されるようになる（オプトアウトは autoUpdate: false）。Bedrock Mantle の sonnet エイリアスが Haiku 4.5 を指していた不具合が直り、Sonnet 5 を有効化していないアカウントはエラーになる。VS Code を Node として起動する wrapper・hook・MCP サーバーは ELECTRON_RUN_AS_NODE=1 が必須になった。機能面では MCP サーバー由来のスキル（ベータ）と PreSkillShellCommand フックが入り、Code Mode が Bedrock・Google Cloud・Foundry の端末セッションへ広がった。"
description: "2026-11-23〜11-25 の Claude Code のパッチをまとめて振り返る。プラグイン marketplace の自動更新の既定化、モデルエイリアスの解決先の修正、hooks とスキルの新しい制御点が中心。"
impact: "managed settings でプラグイン marketplace を配っている組織は、11/30 以降のリリースで自動更新が既定になるため、固定したい marketplace に autoUpdate: false を明示してください。Bedrock Mantle を使っている場合は sonnet が Sonnet 5 を指すようになるので、先にモデルを有効化します。VS Code を Node として起動する hook・MCP サーバー・ラッパーは ELECTRON_RUN_AS_NODE=1 を設定しないと起動しません。CI で claude auth login の成功判定をしている場合、保存失敗時に exit 1 になったため分岐が変わります。"
tags: ["claude-code", "weekly-rollup", "プラグイン", "権限管理", "企業管理", "hooks", "harness-engineering"]
status: "candidate"
relatedKnowledge: []
draft: false
---

## 今週の要点

**単独のセキュリティアドバイザリはありません。放置すると挙動が変わるものが3つあります。**

1. **プラグイン marketplace の自動更新が既定になります (2.1.331)。** managed settings の `extraKnownMarketplaces` に登録した marketplace は、**2026-11-30 以降のリリースで既定で自動更新**されます。版を固定したいならエントリへ `"autoUpdate": false` を明示します。社内配布のプラグインを管理している組織は、ここだけでも先に確認してください。
2. **Bedrock Mantle の `sonnet` が Haiku 4.5 を指していた不具合が直りました (2.1.332)。** 修正後は Sonnet 5（5.5 ではない）を指すため、**Sonnet 5 を有効化していないアカウントはエラーになります。**
3. **`ELECTRON_RUN_AS_NODE=1` が必須になりました (2.1.331)。** ラッパー・hook・MCP サーバーから VS Code を Node として起動する構成は、設定しないと Electron アプリや拡張テストが起動しません。

ほかに、`claude auth login` が保存失敗時も `Login successful.` と表示していた問題が直り **exit 1 を返すように**なりました (2.1.332)。Windows でレジストリの managed settings を使う場合、**`HKLM` のポリシーが `managed-settings.json` より優先され、壊れた値があると起動しません** (2.1.331)。

## 変更一覧

**スキルと hooks** — MCP サーバー由来のスキルがベータで追加（`/` メニューに `server:skill` 形式で並ぶ）。読み込み時にインラインシェルコマンドを拒否できる **`PreSkillShellCommand` フック**も入りました。ただし**2.1.331 以前では、このフック名を書いた設定ファイルがあると起動時にダイアログが出ます** (2.1.332)。`PermissionDenied` フックの `retry: true` は「依頼した呼び出しのみ再実行」の意味に変わりました (2.1.331)。

**フリーズの修正** — 今週いちばん件数が多い箇所です。hook の出力垂れ流し、ローカル MCP サーバーの標準出力の溢れ、誰も書き込まない named pipe（ロックされた `.env` など）の読み取り、ワイルドカードの多い権限ルールと長いコマンドの突き合わせで固まらなくなりました (2.1.332)。

**Code Mode と企業環境** — Amazon Bedrock・Google Cloud の Agent Platform・Microsoft Foundry・Claude Platform on AWS の端末セッションで Code Mode が使えるようになり、`claude doctor` に API 疎通の診断（到達可否・HTTP ステータス・未実施の理由）が付きました (2.1.331)。

**監視** — トレーススパンへ `gen_ai.usage.*` などを追加 (2.1.331)、応答ログ有効時に `assistant_response` イベントを出力 (2.1.332)。

## 拾わなかったもの

2版で約250件あり、大半は VS Code 拡張の UI 修正です。質問の選択肢が Yes 先頭へ並び替わった変更（Down→Enter が No になる）のように、自動操作に影響する細かな変更も含まれます。

- [anthropics/claude-code CHANGELOG](https://raw.githubusercontent.com/anthropics/claude-code/main/CHANGELOG.md)
