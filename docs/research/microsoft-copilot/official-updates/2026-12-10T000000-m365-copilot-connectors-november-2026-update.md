---
date: 2026-12-10
title: "Copilot Connectors が Work IQ 経由で他ランタイム（GitHub Copilot / Claude 等）からも使えるように、書き込みアクションが GA"
service: "Microsoft Copilot"
source: https://techcommunity.microsoft.com/blog/microsoft-copilot-blog/microsoft-copilot-connectors-update-november-2026/4580344
fetched_at: 2026-12-14T10:10:00+09:00
published_at: 2026-12-10
date_precision: date-only
category: release
---

# 2026-12-10 Microsoft Copilot Connectors 11月分

## 公式内容の日本語要約

**コネクタが Work IQ API を通じて他のエージェントランタイムからも使えるようになった。** 公式が挙げる例は GitHub Copilot、Copilot Studio、**Claude**。利用者が一度つなげば、Microsoft 365 Copilot の内外で共有される。コネクタは Work IQ の Copilot ツールと discovery / entity-operation ツールにも寄与する。

**書き込みアクション（connector actions）が GA**（Copilot Chat / Cowork）。Copilot が接続先アプリのレコードを作成・更新・削除できる。**実行前に利用者が各アクションをレビューして承認する。**

- **Salesforce（Copilotforce）**: Public Preview。Copilot Chat / Cowork にライブの CRM データを持ち込み、営業向けの組み込みスキルを提供（記事内で「38+」「39+」の両表記）
- **ServiceNow**: 管理者が公開するコネクタ。インシデント・リクエストへのライブアクセスに加え、作業メモの追加やインシデントの再割り当てといったアクションに対応
- 法務・ソフトウェア系の**コネクタ22種が GA**。PubMed / ClinicalTrials.gov の回答品質改善。Benchling と Icertis が管理者公開コネクタとして追加
- **Plugin store**: Chat の全利用者がコネクタを発見・取得・認証できる
- 開発・セキュリティ面: **MCP サーバー URL のパラメータ化**、**MCP サーバー向けの静的 egress IP**、Chat / Word / Excel / PowerPoint / Cowork をまたいで持続するサインイン
- 増分 ID クロール（Jira Data Center、Confluence オンプレミス）は Private Preview で GA 予定。Client ID Metadata Document 対応は coming soon

**管理者の設定**
- **新規コネクタは既定オフ。** Agents > Settings > Agent and plugin access で全エージェント・プラグインをブロックしてから、選んだコネクタだけ有効化できる。**グローバルのオン / オフ制御が Microsoft 公開コネクタも対象に含むようになった**
- テナント全体の staging 境界、コネクタごとの可視性、限定オーディエンスからの段階ロールアウト
- ServiceNow は管理センター（Copilot > Connectors）で ITSM MCP URL と OAuth 2.0 の client ID / secret を入れ、オーディエンス（選択ユーザー / グループ、または全社）を選ぶ。作成から30分以内にテスト可能
- **ファイアウォールで通信を制限している場合、MCP サーバー向けに Copilot の公開済み静的 egress IP を許可リストへ追加する**
- draft 接続のリマインダーとロールアウト対象拡大のアラートを管理者が受け取れる（Preview）

廃止の記載は無い。

## 影響範囲

- 対象ユーザー: Microsoft 365 Copilot を導入済みの組織の管理者、SaaS 連携の設計担当
- 対象プラン: Microsoft 365 Copilot。一部は対象サービスのライセンス前提
- API / UI / 管理者機能: Work IQ API、MCP、Microsoft 365 管理センター

## 教材化メモ

- **「Microsoft のコネクタ資産が Microsoft 以外のランタイムから使える」という方向転換が、この更新のいちばん大きい点である。** 公式が Claude を例示している。社内データへの接続点を M365 側に1つ持ち、エージェントの実行主体は別という構成が成立する。接続の棚卸しは M365 側で行い、どのランタイムが参照しているかを別途管理する必要が出る。
- **書き込みアクションの GA は、コネクタを「読み取り専用の参照」から「操作主体」へ変える。** 承認が1アクションずつ入る設計なので、承認疲れとの綱引きになる。どのコネクタに書き込みを許すかは、読み取りの許可とは別の判断である。
- **既定オフと「ブロックしてから選ぶ」手順が公式に書かれている点を押さえる。** 前週の GitHub Copilot のコネクタ17追加では、MCP 許可リストをワイルドカードで書いている組織が自動で増える構造だった。Microsoft 側は逆に既定オフを維持している。同じ問題への既定の選び方が2社で違う。
- **静的 egress IP の提供は、MCP サーバーをファイアウォール越しに置く構成を現実的にする。** 逆に言えば、許可リストの維持が運用項目として増える。

## 原文確認

- 公式見出し: Microsoft Copilot Connectors Update: November 2026
- 公式URL: https://techcommunity.microsoft.com/blog/microsoft-copilot-blog/microsoft-copilot-connectors-update-november-2026/4580344
