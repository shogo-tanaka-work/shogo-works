---
date: 2026-12-08
title: "Ignite 2026 の統制系アップデート：Agent 365 のツール統制が GA、Copilot memory の保持・削除ポリシーが GA、DLP の3機能は 2027-01 に Public Preview"
service: "Microsoft Copilot"
source: https://techcommunity.microsoft.com/blog/microsoft-copilot-blog/secure-and-govern-microsoft-copilot-and-cowork-ignite-2026-updates/4580096
fetched_at: 2026-12-14T10:05:00+09:00
published_at: 2026-12-08
date_precision: date-only
category: release
---

# 2026-12-08 Microsoft Copilot / Cowork の統制アップデート

## 公式内容の日本語要約

Ignite 2026 のセキュリティ・ガバナンス発表を Copilot Chat と Cowork の観点でまとめた記事。**release notes（隔週・最新は 12-01 見出し）側には出ていない統制機能が blog 先行で告知されている。**

**Agent 365 — GA**: Copilot Cowork のプラグインとスキルを Microsoft 365 管理センターから一括統制できる（提供可否、ブロック、ユーザー / グループへの割り当て）。自社プラグインの持ち込みも可能。

**Microsoft Purview**
- **Copilot memory の保持・削除ポリシーが GA。** 他の Purview のロケーションと同様に、Copilot memory を一定期間保持する / 削除する / 両方を設定できる
- 自動ラベル付けのスケール拡大: テナントあたりの日次ラベル付け上限が SharePoint / OneDrive の **10万ファイル → 50万ファイル**、シミュレーションの一致件数上限が **400万 → 2,000万**。属性でサイトを対象化する adaptive scopes が **GA**、保存データ向けの既定ライブラリラベルは **Public Preview**
- 組み込み SIT（機微情報の種類）400種超の精度改善を、利用の多い100種超から**2027-01 にロールアウト**
- **DLP for Copilot の3機能が 2027-01 に Public Preview**: (1) ラベル無しでも選択した SIT に一致するコンテンツを grounding から除外、(2) プロンプトに添付したファイルとリンクも SIT 走査し、一致したコンテンツを処理しない、(3) Copilot の処理がブロックされたときに出す DLP ポリシーヒントへ URL を追加できる
- **すでに GA**: ラベル付きファイル / メールの grounding ブロック、SIT を含むプロンプトのブロック、SIT を含むプロンプトの外部 web 検索ブロック。外部送信者からのメール除外は Public Preview。grounding とプロンプトのルールは1つの DLP ポリシーで設定できる

**compliant web search**（規制業種・政府向け）: Microsoft の境界外へクエリをログしない、リージョン内でのクエリ処理、準拠したキュレーション済み web インデックス。**有効化すると Copilot の web grounding はこのインデックスだけになる。** 商用クラウドは **2027 Q1**、政府クラウド（GCC / GCC-High）は **2027 Q2**。

**SharePoint Advanced Management**: SharePoint Admin Agent が GA（自然言語で過剰共有の検出・コンテンツのライフサイクル・ストレージを管理）、管理者向け Content Governance Hub が GA（dry-run と影響予測、追跡可能なアクション）、サイト所有者向けは Public Preview、カスタムプロパティでのカタログ管理が GA（**一括アクションに「レビュー中コンテンツの Copilot からの発見を制限する」が含まれる**）。

**管理者が期限までに行う作業として明記されたものは無い。**

## 影響範囲

- 対象ユーザー: Microsoft 365 Copilot / Cowork を導入済みの組織の管理者、情シス、法務
- 対象プラン: Purview / SharePoint Advanced Management のライセンス前提
- API / UI / 管理者機能: Microsoft 365 管理センター、Purview、SharePoint 管理

## 教材化メモ

- **「Copilot memory に保持ポリシーが効くようになった」ことが、この週の実務上の目玉である。** 記憶を持つアシスタントは、記録管理の観点では新しいデータロケーションである。他の Purview ロケーションと同じ枠に入ったことで、保持期間の社内規程をそのまま当てられる。
- **DLP の対象が「grounding」から「プロンプトの添付とリンク」へ広がる方向である。** ラベル無しでも SIT 一致で除外できるようになると、ラベル付け運用が追いついていない組織でも最低限の線を引ける。ただし 2027-01 の Public Preview なので、今は設計だけ進める段階。
- **compliant web search は「有効化すると web grounding がそのインデックスだけになる」トレードオフが明記されている。** 規制対応と回答品質を交換する設定であり、全社一律で入れる性質ではない。
- **release notes が隔週で、統制機能は blog 側に先に出るという構造が今週も確認できた。** release notes だけを見る運用では、GA した統制機能を取りこぼす。

## 原文確認

- 公式見出し: Secure and govern Microsoft Copilot and Cowork: Ignite 2026 updates
- 公式URL: https://techcommunity.microsoft.com/blog/microsoft-copilot-blog/secure-and-govern-microsoft-copilot-and-cowork-ignite-2026-updates/4580096
