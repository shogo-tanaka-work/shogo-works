---
date: 2026-12-22
title: "Microsoft Copilot に Claude Opus 5.6 / Sonnet 5.6。Opus 5.6 はデータ保持のオプトインが必須"
service: "Microsoft Copilot"
source: https://techcommunity.microsoft.com/blog/microsoft-copilot-blog/available-today-anthropics-claude-opus-5-6-and-claude-sonnet-5-6-in-microsoft-co/4584239
fetched_at: 2026-12-28T10:20:00+09:00
published_at: 2026-12-22
date_precision: date-only
category: release
---

# 2026-12-22 Microsoft Copilot に Claude Opus 5.6 / Sonnet 5.6。Opus 5.6 はデータ保持のオプトインが必須

## 公式内容の日本語要約

Anthropic の Claude Opus 5.6 と Claude Sonnet 5.6 が Microsoft Copilot に加わった。**Copilot Cowork、Copilot Studio、Copilot Chat、Word、Excel、PowerPoint** へ順次展開する。提供は地域と組織によって異なる。Work IQ がファイル・会議・チャット・業務データへ両モデルを接続する。モデルは Microsoft の Responsible AI 要件に照らして検証済みで、どのモデルを組織で使えるかは IT 管理者が Microsoft 365 管理センターから制御する。

**データの扱いが Sonnet 5.6 と Opus 5.6 で違う。** Sonnet 5.6 は Anthropic が Microsoft のサブプロセッサーとして振る舞い、**Anthropic 側にデータは保持されない**（Microsoft の Product Terms と DPA が適用）。Opus 5.6 は対象要件を満たす組織については同じ扱いだが、**それ以外の組織は Opus 5.6 を有効にするためにデータ保持（DR）へ明示的にオプトインしなければならない。データ保持は全顧客で既定オフ**である。

同じ2モデルは前日（12-21）に Microsoft Foundry 側でも提供開始が告知されており、そちらには API 価格（Opus 5.6 が入力 $5 / 出力 $20 per Mtok、Sonnet 5.6 が入力 $2 / 出力 $10）と、GitHub Copilot / Microsoft 365 Copilot / Copilot Studio を横断して提供されることが記載されている。

**個人向けサブスクリプションの扱いは公式に明示されていない。** 投稿のコメント欄（12-25）で Microsoft 365 Premium の個人契約者から「Word / Excel / PowerPoint のモデルピッカーに 5.5 しか出ない」という質問が出ているが、本メモ作成時点で公式回答は付いていない。告知本文は組織と管理者の文脈でのみ書かれている。

## できるようになったこと

- Copilot Cowork / Studio / Chat と Word / Excel / PowerPoint で Claude Opus 5.6 / Sonnet 5.6 を選べる（対象組織・対象地域から順次）。
- 管理者が Microsoft 365 管理センターから Anthropic モデルへのアクセスを制御できる。

## 影響範囲

- 対象ユーザー: 対象組織の Copilot 利用者。個人向けサブスクリプションでの提供可否は未記載。
- 対象プラン: 記載なし（地域・組織により異なる）。
- API / UI / 管理者機能: **Opus 5.6 は要件を満たさない組織ではデータ保持へのオプトインが必須。既定はオフ。** Sonnet 5.6 はサブプロセッサー扱いで保持なし。

## 教材化メモ

- **GitHub Copilot（12-21）と Microsoft Copilot（12-22）と Claude Code（2.1.354）で、同じ「Opus 5.6 はデータ保持が要る」という条件が同じ週に3面同時に出た。** 製品ごとの事情ではなくモデル側の要件であることが、3つ並べて初めて読者に伝わる。**新モデルの採用判断が、性能ではなくデータ保持ポリシーの可否で決まる**典型例として扱える。
- **Sonnet 5.6 と Opus 5.6 で既定の入り方が違う構造は、管理者が「全部入れる / 全部止める」の二択で考えられなくなったことを意味する。** モデルごとにデータ処理条件が異なるため、モデル一覧の棚卸しが契約条件の棚卸しと同じ作業になる。情シス・法務観点の回で使える。
- **個人契約での提供有無が告知に書かれていない点は、記事化の際に省略しないほうがよい。** 読者の多くは個人契約で、モデルピッカーに出ないことを不具合と受け取りうる。公式は組織向けの文脈でしか書いていないという事実を添える。
- Foundry 側の価格（Opus 5.6 $5/$20、Sonnet 5.6 $2/$10）は、Claude Code の CHANGELOG が記載する $4/$20・$2/$10 と Opus の入力側が食い違う。**同じモデルでも提供経路によって価格が違う**可能性があるため、価格を書くときは経路を明示する。

## 原文確認

- 公式見出し: Available today: Anthropic's Claude Opus 5.6 and Claude Sonnet 5.6 in Microsoft Copilot
- 公式URL: https://techcommunity.microsoft.com/blog/microsoft-copilot-blog/available-today-anthropics-claude-opus-5-6-and-claude-sonnet-5-6-in-microsoft-co/4584239
- 補助: https://techcommunity.microsoft.com/blog/azure-ai-foundry-blog/claude-opus-5-6-and-claude-sonnet-5-6-now-available-in-microsoft-foundry/4583401 （Foundry 側、12-21）
- `microsoft365copilotblog` 配下の canonical URL では Exa が CRAWL_NOT_FOUND を返したため、WebSearch で `microsoft-copilot-blog` 配下の実 URL を特定して Exa で取得した。公開時刻は date-only。
- 原文全文は公式ページで確認してください。
