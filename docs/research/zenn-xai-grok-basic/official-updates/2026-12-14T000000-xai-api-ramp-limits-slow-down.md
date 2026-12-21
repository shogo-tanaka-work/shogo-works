---
date: 2026-12-14
title: "xAI API: 急な利用増で 429 `slow_down` を返す ramp limits"
service: "xAI / Grok"
source: https://docs.x.ai/docs/release-notes
fetched_at: 2026-12-21T10:45:00+09:00
published_at: 2026-12-14
date_precision: date-only
category: policy
---

# xAI API に ramp limits が入った

## 公式内容の日本語要約

公式 release notes の「December 14 — Ramp limits」。**あるモデルで利用量が急激に増えた場合、API が HTTP 429 をコード `slow_down` 付きで返す。** 詳細は Rate limits のドキュメントを参照するよう案内されている。

窓内（2026-12-14〜12-21）の release notes 追加は本項目のみ。11月以降の退役・EOL 告知（`grok-build-0.1` の 2026-11-19 EOL、`grok-imagine-image-quality` の 2026-11-02 退役）は窓外で、新しい期限つき告知は追加されていない。

なお、同じ期間に Grok Bot の release notes が 12-14 / 12-15 / 12-16 / 12-18 / 12-20 に出ている（Apps と Outlook メールルーチン、Apple Watch アプリ、PR カード、読み上げとスキルファイル、Point and Chat など）。Grok Bot は `aiNews.tool` enum では `xai-grok` に含めて扱う。

## 影響範囲

- 対象ユーザー: xAI API を使うアプリケーション開発者
- 対象プラン: API 全般
- API / UI / 管理者機能: レート制限とエラーハンドリング

## 教材化メモ

- 従来の固定レート制限と違い、**「増え方」に対する制限**である点が新しい。バースト的にスケールする実装は `slow_down` を受けた指数バックオフを前提にする必要がある。
- `docs.x.ai` は `docs.grok.com` へ寄せられており、本セッションでは Exa 経由で取得した。

## 原文確認

- 公式見出し: December 14 — Ramp limits
- 公式URL: https://docs.x.ai/docs/release-notes
- 原文全文は公式ページで確認してください。
