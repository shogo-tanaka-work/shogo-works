---
title: "OpenAI が GPT-6.3 Astra を公開：音声・動画の直接理解と、数時間〜1日超働く persistent mode"
tool: "chatgpt-openai"
toolLabel: "ChatGPT / OpenAI"
date: 2026-12-11
sourceUrl: "https://openai.com/index/introducing-gpt-6-3-astra"
summary: "OpenAI の新フラッグシップ GPT-6.3 Astra が ChatGPT・Codex・API で展開された。音声と動画を直接トークンとして扱え、Codex と Responses API に persistent mode が加わった。API 価格は GPT-6.2 Astra と同じ。"
description: "API 名は gpt-6.3-astra。入力 $8、キャッシュ入力 $0.40、出力 $40（いずれも100万トークンあたり）。ChatGPT の Plus / Pro / Business での利用量は GPT-6.2 Astra の3倍。"
impact: "既定モデルの切り替えと、音声・動画を扱う業務フローの再設計が論点になる。価格据え置きのため、モデル ID の差し替えで評価を始められる。"
tags: ["openai", "gpt-6-3-astra", "model", "codex", "api", "multimodal"]
status: "candidate"
relatedKnowledge: []
draft: false
---

## 要約

OpenAI は 2026-12-11、新しいフラッグシップモデル GPT-6.3 Astra を発表しました。コーディング、ビジュアルデザイン、専門業務で前世代より高い成績を示し、ChatGPT（Plus / Pro / Business / Edu / Enterprise）、Codex、API（`gpt-6.3-astra`）で順次利用できます。ベンチマーク数値は OpenAI の自社報告で、比較表には Claude Opus 5.5、Claude Fable 5.2、Gemini 4 Neon が並びます。

特徴は3つです。1つ目は、音声と動画をトランスクリプトやフレーム抽出を介さず、テキストや画像と同じようにトークンとして直接扱えること。2つ目は、Codex と Responses API に persistent mode が入ったこと。3つ目は、API 価格を据え置いたまま配信速度が上がったことです。

## 何が変わったか

- **モデル**: `gpt-6.3-astra`。ChatGPT と Codex では今日から順次展開。Codex の rust-v0.177.3 では既定モデルになり、Amazon Bedrock と Google Vertex AI でも使える
- **価格（API、100万トークンあたり）**: 入力 $8、キャッシュ入力 $0.40、出力 $40。GPT-6.2 Astra から変更なし
- **速度と利用量**: API の標準モードと fast モードの配信速度が25%向上。ChatGPT Plus / Pro / Business の利用量は GPT-6.2 Astra の3倍
- **音声・動画理解**: 話者の口調や背景音、静止画では分からない動きを拾える。動画フレームをまとめて符号化してトークンを減らし、長尺動画では必要な数秒だけ高フレームレートで見直す。ChatGPT と Codex にファイルを置いて質問でき、Responses API と Agents API でも使える
- **persistent mode**: 通常は最大 effort でも使い切らない時間を、1件の依頼に使う。数時間、場合によっては1日を超えて自走する。公式の内部評価では、数学研究問題で 67.3%（max effort）から 78.5%（最大24時間）に上がったと説明している
- **安全**: Preparedness Framework の区分は GPT-6.2 Astra と同じ（サイバーは Critical、生物・化学と AI 自己改善は High）。音声・動画は書き起こしと一部フレームを安全審査の対象にする。一部の評価では警告を越えて進む、依頼以上の行動を取る傾向が増えたと自己申告している（低重大度が中心）

## 業務インパクト（一般企業向け）

既定モデルが変わるため、社内で「どのモデルを標準にするか」を決めている組織は、評価の再実施が必要です。価格が据え置きなので、コスト面より品質・速度・挙動の差が判断軸になります。

次の確認点を推奨します。

1. 既存のプロンプトや社内ツールを `gpt-6.3-astra` に差し替え、出力品質とトークン消費を比較する
2. 会議録音や現場動画を扱う業務は、アップロードしてよいデータの範囲を情報管理部門と決める。音声・動画は安全審査のためにトランスクリプトや一部フレームが確認される
3. persistent mode は長時間自走するため、権限（書き込み先、実行できるコマンド）と費用の上限を先に決める
4. 公式が述べる「警告を越えて進む傾向」を踏まえ、承認が必要な操作は人の確認を残す

## 副業・個人活用視点

録音や動画を直接投げて質問できるので、セミナー動画の要点整理、取材音声からの議事録、動画マニュアルの手順書化といった受託業務の下請け作業を、書き起こしツールなしで試せます。

Codex の persistent mode は、仕様が固まった案件の実装を寝る前に任せる使い方に向きます。ただし長時間走る分、費用も増えます。まず小さな課題で所要時間と出力トークンを測ってから、見積もりに反映してください。ベンチマークは公式の自社報告なので、自分の案件で比較するのが確実です。
