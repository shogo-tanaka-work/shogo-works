---
date: 2026-12-11
title: "Gemini 4 のキャッシュ書き込みが 2027-01-12 から有料（1.25倍）に"
service: "Gemini / Gemini API"
source: https://ai.google.dev/gemini-api/docs/caching
fetched_at: 2026-12-13T09:10:00+09:00
published_at: 2026-12-11
date_precision: date-only
category: policy
---

# 2026-12-11 Gemini 4 caching and pricing changes

## 公式内容の日本語要約

Gemini API の Release notes（2026-12-11）に、Gemini 4 全モデルの暗黙キャッシュの課金変更が予告された。2027-01-12 から、キャッシュへ書き込まれたトークンはサービスティアの基本入力単価の1.25倍で課金される。代わりに、書き込まれたコンテキストは既定で最低5分間（TTL）、読み出し95%割引（0.05倍）の対象になり、エージェントループなどでヒット率が読みやすくなる。

キャッシュは既定で有効のまま。リクエストごとに `cache_control={"mode": "off"}` を付ければ書き込みを止められ、基本単価（1.0倍）で済む。この指定は今から追加でき、2027-01-12 に有効になる。Gemini 3 以前、Batch API は対象外（Batch は当面、書き込み無料の暗黙キャッシュのまま）。

## できるようになったこと

- 5分TTLで読み出し割引が保証される（従来は best-effort）
- `cache_control` で書き込みを請求単位で無効化できる

## 影響範囲

- 対象ユーザー: Gemini API で Gemini 4（Neon / Carbon / Hydrogen / Argon）を使う開発者
- 対象プラン: 有料ティア（Standard / Flex / Priority。Batch は対象外）
- API: 毎回ユニークなプロンプトの単発処理は、何もしないと入力側が最大1.25倍になる

教材化メモ: src/content/ai-news-notes/gemini/gemini-4-caching-pricing-change.mdx

## 原文確認

- 公式見出し: Upcoming Gemini 4 caching and pricing changes
- 公式URL: https://ai.google.dev/gemini-api/docs/caching 、https://aistudio.google.com/docs/changelog
- 原文全文は公式ページで確認してください。
