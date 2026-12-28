---
title: "Claude Code 週次まとめ（12/21〜12/24） — 既定モデルがデータ保持の要る Opus 5.6 へ替わり、クォータの無いクラウドでは要求が落ちる"
tool: "claude-code"
toolLabel: "Claude Code"
date: 2026-12-28
sourceUrl: "https://raw.githubusercontent.com/anthropics/claude-code/main/CHANGELOG.md"
summary: "2026-12-21 から 12-24 の Claude Code（2.1.354 / 2.1.355 / 2.1.356 / 2.1.357 / 2.1.358）をまとめる。単独のセキュリティアドバイザリはないが、2.1.354 で既定モデルが Opus 5.6 / Sonnet 5.6 へ入れ替わり、既定の Opus はデータ保持を必要とするものになった。ゼロデータ保持の確認が取れていない組織で 5.5 に留まるには ANTHROPIC_DEFAULT_OPUS_MODEL を設定する。Amazon Bedrock と Google Cloud の Agent Platform ではクォータが無いと要求が失敗またはハングし、Bedrock で Sonnet 5.6 へ移ったセッションはモード未設定なら auto mode で始まる。Bedrock と Claude Platform on AWS では sonnet / opusplan が Sonnet 5.6 になった結果 to-do リストが切れる。読み取り専用に絞ったサブエージェントが auto mode で直近メッセージを受け取っていた 2.1.347 の退行も修正された。"
description: "2026-12-21〜12-24 の Claude Code のパッチをまとめて振り返る。既定モデルの入れ替わりとデータ保持要件、プロバイダーごとの差、情報の渡りすぎと作業ツリーの取り違えの修正が中心。"
impact: "既定の Opus がデータ保持を要するモデルになりました。ゼロデータ保持の確認が取れていない組織で Opus 5.5 に留めるなら ANTHROPIC_DEFAULT_OPUS_MODEL を設定してください。Amazon Bedrock と Google Cloud の Agent Platform を使う環境は、5.6 のクォータが無いと要求が失敗またはハングするため、既定モデルの環境変数を先に設定してください。Bedrock 利用者は、セッションが勝手に auto mode で始まらないよう disableAutoMode を確認し、to-do リストが必要なら CLAUDE_CODE_ENABLE_TODO_TOOLS=1 を設定してください。Team / Enterprise でコネクタへのファイル受け渡しを使うには、オーナーが File transfers を有効にする必要があります。2.1.347 から 2.1.353 を使っていた環境では、読み取り専用に絞ったサブエージェントへ直近のメッセージが渡っていた点を把握してください。"
tags: ["claude-code", "weekly-rollup", "モデル選定", "データ保持", "権限管理", "Bedrock", "企業管理", "harness-engineering"]
status: "candidate"
relatedKnowledge: []
draft: false
---

## 今週の要点

**単独のセキュリティアドバイザリはありません。ただし 2.1.354 は設定の見直しが要ります。**

1. **既定の Opus がデータ保持を要するモデルになりました**（ゼロデータ保持の確認済み組織を除く）。5.5 に留めるなら `ANTHROPIC_DEFAULT_OPUS_MODEL` を設定します。
2. **Bedrock と Vertex は、5.6 のクォータが無いと要求が失敗またはハングします。** 既定モデルの環境変数を先に設定してください。
3. **Bedrock で Sonnet 5.6 へ移ったセッションは、指定が無ければ auto mode で始まります**（`disableAutoMode` で停止）。
4. **読み取り専用のサブエージェントが auto mode で直近メッセージを受け取る退行が直りました。2.1.347〜2.1.353 は渡っていました。**

## 変更一覧

**モデル既定の入れ替わり** — 保存した 5.5 の選択も 5.6 へ移ります（戻すのは `/model claude-opus-5-5`）。**effort は medium 始まりで、5.5 用の設定は引き継がれません。** Enterprise は管理者の許可待ちです。**Bedrock の大半と Claude Platform on AWS では `sonnet` と `opusplan` が Sonnet 5.6 になり、to-do リストが切れます**（`CLAUDE_CODE_ENABLE_TODO_TOOLS=1` で維持）。

**ファイルの受け渡しと auto mode** — コネクタへローカルファイルを送れます（`-p` は対象外、Team / Enterprise はオーナーが File transfers を有効化）。Windows の Git Bash では、対象が書き出されていない再帰削除を auto mode が判定します (2.1.358)。

## 拾わなかったもの

2.1.355〜2.1.357 は「Bug fixes and reliability improvements」の1行のみ。2.1.354 の残り50件超は、作業ツリーの取り違えと sshfs 越しの保存によるファイル消失の修正、`claude -p` の終了処理、プロバイダー別のフォールバック挙動です。

- [anthropics/claude-code CHANGELOG](https://raw.githubusercontent.com/anthropics/claude-code/main/CHANGELOG.md)
