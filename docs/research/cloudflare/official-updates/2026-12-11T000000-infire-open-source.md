---
date: 2026-12-11
title: "推論エンジン Infire をオープンソース化"
service: "Cloudflare"
product: "Workers AI"
source: https://blog.cloudflare.com/tag/ai/
fetched_at: 2026-12-13T09:10:00+09:00
published_at: 2026-12-11
date_precision: date-only
category: enhancement
---

# 2026-12-11 Open-sourcing Infire

## 公式内容の日本語要約

Cloudflare が Rust 製の推論エンジン Infire を、参照実装としてオープンソース化した。RDMA 越しの disaggregated prefill により GPU 効率を高め、Kimi K2.7 Code では SGLang より prefill が最大44%速いと自社報告している。ブログは設計上の学びも共有している。

## 影響範囲

- 対象: 推論基盤を自前で運用する開発者。Workers AI の利用方法は変わらない。

## 教材化メモ

- 推論基盤の最適化事例として参照できる程度。利用者向けの手順は無い（スコア不足で見送り）。

## 原文確認

- 公式見出し: Open-sourcing Infire: Lessons from building an inference engine in Rust
- 公式URL: https://blog.cloudflare.com/tag/ai/（一覧のみ確認。個別ポストの本文は未取得）
- 原文全文は公式ページで確認してください。
