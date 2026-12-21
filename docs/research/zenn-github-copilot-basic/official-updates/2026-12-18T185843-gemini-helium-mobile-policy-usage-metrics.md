---
date: 2026-12-18
title: "Gemini Helium が GA、GitHub Mobile の Copilot が独立ポリシーに、利用メトリクスの VS Code エージェント件数を訂正"
service: "GitHub Copilot"
source: https://github.blog/changelog/2026-12-18-gemini-helium-in-github-copilot/
fetched_at: 2026-12-21T10:10:00+09:00
published_at: 2026-12-18T18:58:43Z
date_precision: timestamp
category: release
---

# モデル追加と管理面の分離

## 公式内容の日本語要約

**Gemini Helium が GitHub Copilot で GA（12-18）**。想定用途はエージェント的なコーディング（ツール呼び出しの連鎖でタスクを進める使い方）。課金はプロバイダのリスト価格に基づく従量課金で、**premium request 方式のままの年額サブスクリプションには含まれない**。対象は Copilot Pro / Pro+ / Max / Business / Enterprise の従量課金。VS Code、Visual Studio、Copilot CLI、cloud agent、Copilot app、github.com、GitHub Mobile、JetBrains、Xcode、Eclipse、Copilot SDK のモデルピッカーから選べる。段階展開。Business / Enterprise の管理者は Copilot ポリシー設定で制御でき、**default model enablement により、管理者が全体既定を切っているか当該モデルを明示的に無効化していない限り新規モデルは自動で有効になる**。

**GitHub Mobile の Copilot が独立ポリシーに（12-18、GA）**。従来は Copilot in the cloud ポリシーが github.com とモバイルをまとめて統制していた。モバイル設定がその下位ポリシーになり、github.com では使えるままモバイルだけ無効化できる。下位ポリシーは明示的に切るまで親の値を継承する。Copilot Business / Enterprise の管理者は Enterprise の AI controls でモバイル設定を確認する。

**利用メトリクスの訂正（12-18）**。VS Code のエージェント件数が訂正された。あわせて Copilot app のバージョンが usage metrics API から取得できるようになった。**2026-12-10 以降は code review の活動が cloud agent 件数に含まれなくなっている**ため、過去と比較する際は数え方の変更を踏まえる。

## 影響範囲

- 対象ユーザー: 従量課金で Copilot を使う開発者、Business / Enterprise 管理者、利用量を集計している担当
- 対象プラン: 従量課金の Copilot 各プラン（年額 premium request 方式は Gemini Helium 対象外）
- API / UI / 管理者機能: Copilot ポリシー設定、Enterprise AI controls、usage metrics API

## 教材化メモ

- 「新規モデルが既定で有効になる」挙動は、モデル統制を効かせたい組織が最初に確認すべき設定。
- 利用メトリクスの数え方変更は、品質やボリュームが変わらないのにダッシュボードの数字が動く例。

## 原文確認

- 公式URL: https://github.blog/changelog/2026-12-18-gemini-helium-in-github-copilot/
- 公式URL: https://github.blog/changelog/2026-12-18-standalone-policy-for-copilot-in-github-mobile-ga/
- 原文全文は公式ページで確認してください。
