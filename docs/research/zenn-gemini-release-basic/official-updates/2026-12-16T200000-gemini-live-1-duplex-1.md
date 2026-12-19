---
date: 2026-12-16
title: "Gemini Live 1 / Gemini Live Duplex 1"
service: "Gemini"
source: https://blog.google/innovation-and-ai/models-and-research/gemini-models/gemini-live-duplex-1/
fetched_at: 2026-12-17T09:15:00+09:00
published_at: 2026-12-16T20:00:00Z
date_precision: timestamp
category: release
---

# 2026-12-16 Gemini Live 1 / Live Duplex 1

## 公式内容の日本語要約

Google が音声・映像のリアルタイム会話モデル2種を発表した。Gemini Live Duplex 1 は、見る・聞く・話すを同時に行うフルデュープレックスモデルで、相手の発話中も相づちを返し、必要なら割り込める。主に英語向けで、2000以上の音声に対応する。Gemini Live 1 は本番の音声エージェント向けの上位版で、70以上の言語に対応し、多言語のタスク完了率（Tau-Bench 3.0 Voice）が79.2%から88.0%に上がった。

両モデルとも Google AI Studio と Live Interactions API（`gemini-live-duplex-1` / `gemini-live-1`）で今日から使える。暗黙キャッシュに対応し、キャッシュ済み入力は95%割引。Gemini アプリのモバイル版 Gemini Live は Gemini Live 1 に更新され、段階的に展開される。全音声に SynthID 透かしが入る。

## できるようになったこと

- 発話の途中でも割り込み・相づちが成立する会話
- カメラ・画面を見ながら話し続ける
- 開発者は WebRTC / WebSocket で組み込める（LiveKit、Pipecat、Vercel などが対応）

## 影響範囲

- 対象ユーザー: Gemini アプリ利用者、音声エージェントを作る開発者
- API: Live Interactions API、Gemini API

教材化メモ: src/content/ai-news-notes/gemini/gemini-live-1-duplex-1.mdx

## 原文確認

- 公式見出し: Pushing the frontier of natural conversations with Gemini Live 1 and Gemini Live Duplex 1
- 公式URL: https://blog.google/innovation-and-ai/models-and-research/gemini-models/gemini-live-duplex-1/
- 原文全文は公式ページで確認してください。
