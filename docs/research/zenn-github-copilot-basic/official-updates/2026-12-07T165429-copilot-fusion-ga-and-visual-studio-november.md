---
date: 2026-12-07
title: "Copilot Fusion が全プランで GA（モデル費用30%割引は 2026-12-31 まで）/ Visual Studio 11月分"
service: "GitHub Copilot"
source: https://github.blog/ai-and-ml/copilot-fusion-1-among-coding-agents-at-one-third-the-cost/
fetched_at: 2026-12-14T09:40:00+09:00
published_at: 2026-12-07T16:54:29Z
date_precision: timestamp
category: release
---

# 2026-12-07 Copilot Fusion GA / Visual Studio 11月分

## 公式内容の日本語要約

**Copilot Fusion** が research preview（Project HydraFusion）から全 Copilot プランで一般提供になった。ターンごとにモデル・ワークフロー・推論努力を選ぶオーケストレータで、利用者が選ぶのは効力レベル（Standard / High / Max）だけである。ワークフローは Single（大半）、Cascade（安価なモデルが試行し読み取り専用の judge が1〜5で採点、3以上で採用、下回ると強いモデルへ修復を回す）、Critique（1モデルが起案し別系統の批評者が最大3体レビュー、起案者が改稿）の3種。Max では150超のプランが開く。

Artificial Analysis の Coding Agent Index v2.1（2026-12-04 時点）で Fusion Max が17エージェント中1位（スコア60、タスクあたり $4.13）。Terminal-Bench 4.1 は 71.2%。

- **課金は使われた各モデルの通常レート**。合算されるため、効力レベルの選択がそのままコストになる
- **2026-12-31 まで、有料 Copilot プランはモデル費用が30%割引**
- **管理者は Fusion が使えるモデルを制御でき、既定モデルにもできる**。ルーティングは管理者の許可リストを必ず尊重する

同日の Visual Studio 2026 11月分では、新しい Copilot Chat が対象アカウントで既定化（会話モードとツール権限を会話ごとに独立）、instruction ファイル / skills / MCP サーバーを AI Customization から個別に有効・無効化、保存済み認証の失効、クラッシュダンプ解析、Git コンフリクトの Auto Resolve、Change Groups が入った。全 Copilot プラン対象。

## 影響範囲

- 対象ユーザー: 全 Copilot プラン（Fusion）、Visual Studio 2026 利用者
- 対象プラン: Free / Student / Pro / Pro+ / Max / Business / Enterprise
- API / UI / 管理者機能: 管理者はモデル許可リストと既定モデルを制御

## 教材化メモ

- **「モデルを選ぶ」から「モデルの選び方を選ぶ」への移行例である。** 利用者が決めるのはコスト上限に相当する効力レベルだけで、実際のモデル選択は decision table が引く。ルーティングポリシーをバージョン管理されたデータとして持ち、コード変更なしにロールバックできる設計は、ハーネス側の統制の実装例として読める。
- **割引期限（2026-12-31）がコスト評価の窓を切っている。** 割引中の実測値で年明け以降の予算を立てると外れる。

## 原文確認

- 公式見出し: Copilot Fusion: #1 among coding agents, at one-third the cost / GitHub Copilot in Visual Studio — November update
- 公式URL: https://github.blog/ai-and-ml/copilot-fusion-1-among-coding-agents-at-one-third-the-cost/ 、 https://github.blog/changelog/2026-12-07-github-copilot-in-visual-studio-november-update-2
