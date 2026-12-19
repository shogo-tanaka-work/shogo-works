---
title: "Gemini Helium が登場 — Hydrogen より出力トークン40%減で同等の知能、API は入力 $1.50 / 出力 $7.50（100万トークン）"
tool: "gemini"
toolLabel: "Gemini"
date: 2026-12-18
sourceUrl: "https://blog.google/innovation-and-ai/models-and-research/gemini-models/introducing-gemini-helium/"
summary: "Google が 2026-12-18 に、高頻度・大量処理向けの新モデル Gemini Helium を発表した。既定の思考設定で Gemini Hydrogen と同等の知能スコアを保ちながら出力トークンを40%以上減らし、社内のライブコーディング試験ではコストを20〜30%削減、xhigh で最大2倍速くコーディングターンを終えると説明している。API 料金は入力100万トークンあたり $1.50、出力 $7.50、コンテキストは100万トークン。Gemini API、Google AI Studio、Google Antigravity、Gemini for business、Gemini アプリ、AI Pro / Ultra の AI モード（検索）で提供が始まった。大きなモデルが計画し、Helium が並列サブエージェントとして実行する使い方が前提に置かれている。"
description: "Gemini Helium の位置づけ、性能の主張、料金、提供範囲、サブエージェント用途での使いどころを整理する。"
impact: "大量処理・サブエージェント用途のコストと待ち時間の見直し材料になる。数値は Google 社内評価が中心のため、自社データでの検証が前提になる。"
tags: ["gemini", "gemini-helium", "model", "pricing", "subagent", "api"]
status: "candidate"
relatedKnowledge: []
draft: false
---

## 要約

Google は 2026-12-18、**高頻度・大量処理向けの新モデル「Gemini Helium」**を発表しました。位置づけは、複雑な多段タスクを「速く、安く」こなすモデルです。比較対象は前世代の **Gemini Hydrogen** で、公式は「既定の思考設定で Hydrogen の最高知能スコアに並びつつ、出力トークンは40%以上少ない」と説明しています。

提供先は、Gemini API、Google AI Studio、Google Antigravity、Gemini for business、Gemini アプリ、そして Google AI Pro / Ultra 契約者向けの検索の AI モードです。

## 何が変わったか

- **料金とコンテキスト**: 入力100万トークンあたり **$1.50**、出力 **$7.50**、コンテキストウィンドウは **100万トークン**。
- **コストと速度（社内評価）**: ライブコーディング試験で、medium の思考設定では推定コストが **20〜30%低下**、xhigh ではコーディングのターンが **最大2倍速く**完了したとされています。
- **コーディングの「規律」**: 既存コードベースで周辺を書き換えず対象だけを直す傾向を強調しています。Hydrogen との比較で、頼まれていない操作は半分以下、根拠のない主張はほぼ半減、同じファイルの再読込は54%減、開発者による取り消し・差し戻しは40%減と公表されています。
- **ベンチマーク**: Arena の Code Arena: WebDev で 1,755（Hydrogen は 1,699）、Agents' Last Exam で 74.3%（Hydrogen は 67.3%）、GraphWalks（25万〜100万トークン）で 86.8%（同 58.5%）。Artificial Analysis Intelligence Index v5.1 では xhigh で 55（同 50）。いずれも公式ブログ記載の値です。
- **サブエージェント前提の設計**: 上位の Gemini Neon が計画・調整を担い、Helium が調査・ファイル参照・実装を並列で実行する構成が例示されています。ツール呼び出しの並列化や構造化出力にも対応するとされています。
- **セキュアコード生成**: 社内評価 TrustyWebBench v1.8 で Hydrogen の 1.5% に対し 7.5%。絶対値は低く、「安全なコードが自動で出る」と読むのは危険です。

## 業務インパクト（一般企業向け）

**最大の論点は、日々の大量処理を Helium に寄せたときのコストです。** 問い合わせ分類、文書要約、定型の社内ワークフローのように「毎日何万回も呼ぶ」処理は、単価と出力トークン量の両方が効きます。公式の主張が自社データでも成り立つなら、**同じ品質でトークン消費が4割減る**ため、月額の見積もりが変わります。

ただし、数値の大半は **Google 社内評価**です。導入判断は次の順で進めるのが現実的です。

1. 現行モデル（Hydrogen や他社の同クラス）で、**自社の代表的な50〜100件**を同条件で流し、品質・出力トークン・待ち時間を比較する。
2. 思考設定（medium / xhigh など）ごとにコストを測る。**設定で性能と単価が大きく動く**ため、1設定だけの比較は不十分です。
3. サブエージェント構成を採る場合は、上位モデルと Helium の役割分担をテストし、**失敗時に誰が検知するか**を決めておく。

**セキュリティ面の注意**: セキュアコード生成の指標が改善したとはいえ 7.5% にとどまります。生成コードのレビューとスキャンは省略できません。

## 副業・個人活用視点

**個人開発や小規模案件では、「安く速い実行役」を確保できる点が効きます。** 大きなモデルに設計と難所を任せ、細かい修正や調査を Helium に回す構成は、API 費用を抑えたまま作業を並列化できます。Google AI Studio で試せるため、まず無料枠や小額で、自分の案件に近い作業を数件流してみてください。

**受託で提案する場合**は、料金表の単価だけでなく「同じ成果物を出すのに必要なトークン数」で見積もるのが誠実です。公式数値をそのまま顧客に示さず、**自分で測った比較結果**を添えると説得力が増します。

## 関連リンク

- Google Blog（Introducing Gemini Helium）: https://blog.google/innovation-and-ai/models-and-research/gemini-models/introducing-gemini-helium/
