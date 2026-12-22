---
title: "Opus 5.6 / Sonnet 5.6 の API 移行：thinking 常時オン、構造化出力の保証なし、Opus は保持必須"
tool: "claude"
toolLabel: "Claude"
date: 2026-12-21
sourceUrl: "https://platform.claude.com/docs/en/models/sonnet-5-6/migration-guide"
summary: "Claude Opus 5.6 / Sonnet 5.6 の API には破壊的変更がある。thinking は常にオンで無効化は 400 エラー。Structured Outputs v2 ではスキーマ一致が保証されず、schema_enforcement_failed で終わることがある。Opus 5.6 は 30 日のデータ保持が必須。モデル ID を差し替えるだけでは動かない。"
description: "モデル ID の差し替え前に確認する4点を、公式の移行ガイドに沿って整理する。"
impact: "thinking を無効にしている、または構造化出力・strict ツールを使っている既存コードは、5.6 へ切り替えると 400 エラーや想定外の出力で壊れる。ZDR 契約の組織は Opus 5.6 を使えない場合がある。"
tags: ["claude", "opus-5-6", "sonnet-5-6", "破壊的変更", "api", "structured-outputs"]
status: "candidate"
relatedKnowledge: []
draft: false
---

## 要約

Claude Opus 5.6 / Sonnet 5.6 は、価格こそ据え置きですが、**API の挙動が変わっています**。公式の移行ガイドと「What's new」には破壊的変更が明記されています。

## 何が変わったか

**1. thinking は常にオンです。** `thinking: {"type": "disabled"}` や、Sonnet 5.5 で使っていた `between_tools` は 400 エラーになります。`thinking` を省くか `adaptive` を指定します。減らしたいときは `output_config.effort` を `low` にします。thinking のトークンは `max_tokens` に含まれ、出力として課金されます。レスポンスの先頭が thinking ブロックになるため、`content[0].text` のような位置指定は壊れます。thinking ブロックは編集せずに返す必要があります。

**2. 構造化出力（Structured Outputs v2）は、スキーマ一致を保証しなくなりました。** 一致できない場合は、200 ステータスで `schema_enforcement_failed` という stop reason が返ります。Amazon Bedrock では今のところ 400 エラーです。JSON は `end_turn` のときだけ使い、ツール呼び出しは `tool_use` のときだけ実行します。スキーマが必須とする値が原文に無いと、モデルが値を作るか、一致に失敗します。`null` を許す定義にします。`nullable` のような JSON Schema 外のキーワードは 400 になるため、`anyOf` と `{"type": "null"}` に置き換えます。

**3. Opus 5.6 は 30 日のデータ保持が必須です。** 満たさない API リクエストは 400（Google Cloud の Google 管理版では 403）を返します。Enterprise Frontier Safeguards の ZDR は使えます。それ以外の ZDR（Legacy ZDR）は、組織によって使えない場合があります。保持を有効にしたワークスペースを別に作って呼び分ける方法が案内されています。

**4. ストリーミングの扱いが変わります。** thinking の要約は一括で届き、イベントの間隔が最大30秒空きます。短いアイドルタイムアウトは延ばします。`content_block_stop` が無いツール呼び出しは実行せず捨てます。

## 業務インパクト（一般企業向け）

既定のモデルが自動で 5.6 に上がる前に、本番のコードを検証環境で通しておく必要があります。見るべきは、thinking の無効化、構造化出力・strict ツールの利用、`max_tokens` の余裕、ストリームのタイムアウトです。Sonnet 5.6 は同じ文章でトークンが約30%増えるという公式の説明があり、単価が下がっても請求額は同じ比率では下がりません。

法務・情報システムは、Opus 5.6 のデータ保持要件を早めに確認します。ZDR を前提に契約している業務は、Opus 5.5 に留めるか、保持を許す別ワークスペースに分ける判断が必要です。

## 副業・個人活用視点

API を自作のツールで使っているなら、まず `thinking` の指定を消し、effort を `low` から試すのが最短です。構造化出力を使う処理は、失敗時のリトライ（回数を限る）と、`null` を許すスキーマを入れておくと、5.6 に上げたときに止まりにくくなります。
