---
title: "Gemini Transcribe Live 1 と Gemini Transcribe 1：リアルタイム用と最大8時間の録音用に分けた音声認識モデル"
tool: "gemini"
toolLabel: "Gemini"
date: 2026-12-10
sourceUrl: "https://blog.google/innovation-and-ai/models-and-research/gemini-models/gemini-transcribe-1/"
summary: "Google が音声認識モデル2種を公開した。Live 1 は88言語のリアルタイム用、Transcribe 1 は93言語・最大8時間の録音用で、どちらも Google AI Studio と Gemini から使える。"
description: "カスタム用語を最大1,000件登録でき、言語タグも返す。Transcribe 1 は単語単位のタイムスタンプと、15分未満の録音での最大8話者分離に対応する。精度の数値は Google 自身の発表。"
impact: "電話窓口や会議録の文字起こしを作る開発者は、用途別にモデルを選べる。精度は自社データで検証してから採用する。"
tags: ["gemini", "speech-to-text", "voice-agent", "transcription", "audio"]
status: "candidate"
relatedKnowledge: []
draft: false
---

## 要約

Google は 2026-12-10、Gemini の音声認識モデル Gemini Transcribe Live 1 と Gemini Transcribe 1 を公開しました。新しい命名規則を採用した最初の Gemini Audio モデルです。開発者と事業者は Google AI Studio と Gemini から使え、Gemini アプリと YouTube にも順次展開されます。

## 何が変わったか

| | Gemini Transcribe Live 1 | Gemini Transcribe 1 |
| --- | --- | --- |
| 用途 | リアルタイム（音声エージェント、電話） | 録音済み音声のバッチ処理 |
| 言語 | 88言語 | 93言語 |
| 得意分野 | 8kHz の電話音声、騒音下、短い返答、英数字 | 最大8時間、単語単位のタイムスタンプ |
| 話者分離 | - | 15分未満の録音で最大8話者 |

- どちらも**カスタム用語を最大1,000件**登録でき、薬品名のような専門用語の認識を補えます
- 話された言語のタグを自動で返すため、通話の振り分けや地域別の書式切り替えに使えます
- 公式は、Voice Arena のストリーミング部門で Live 1 が単語誤り率とエンティティ精度で1位、Artificial Analysis では Transcribe 1 の非ストリーミング誤り率が 2.6% から 2.2% になったと説明しています。いずれも Google による発表で、各社の独立検証ではありません
- Transcribe 1 は前世代の Gemini 3.5 Transcribe より約30%速く処理するとされています

## 業務インパクト（一般企業向け）

コールセンター、会議録、決算説明会や研修の録音のように、音声を文字にする業務が対象です。**リアルタイムと録音処理でモデルが分かれた**ため、既存の仕組みでどちらに当たるかを先に仕分けます。

採用前の確認点は次のとおりです。

1. 自社の実音声（電話品質、方言、業界用語）でサンプルを取り、誤り率を測る
2. 登録したい用語リストの量が1,000件に収まるか
3. 話者分離の条件（15分未満）に会議録の長さが合うか
4. 料金と提供条件。今回は本文の前半で確認しており、料金は公式ページで必ず確認する

## 副業・個人活用視点

長い録音の文字起こしと話者分離は、議事録作成やインタビュー起こしの下請けに使えます。専門用語を最大1,000件登録できるため、クライアントごとの用語集を持っておくと、修正の手間を減らせます。

ただし、話者分離は短い録音に限られます。1時間の会議を分離つきで起こしたい場合は、15分前後に区切る運用になるかを、公式の最新仕様で確かめてから見積もりに入れてください。
