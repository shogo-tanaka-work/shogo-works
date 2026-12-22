---
title: "Claude Opus 5.6 / Sonnet 5.6 公開。価格は据え置き、Sonnet 5.6 は Free の既定に"
tool: "claude"
toolLabel: "Claude"
date: 2026-12-21
sourceUrl: "https://www.anthropic.com/news/claude-opus-5-6"
summary: "Anthropic が Claude Opus 5.6 と Sonnet 5.6 を公開した。価格は前世代と同じ（Opus $4/$20、Sonnet $2/$10 per MTok）。Opus 5.6 は FrontierCode 2.0 で 57.6%（Opus 5.5 は 47.3%）と、視覚・空間認識とコーディングが伸びた。Sonnet 5.6 は Free プランの既定モデルになる。Claude Code は 2.1.354 で両モデルを既定にした。"
description: "Opus 5.6 / Sonnet 5.6 の性能、価格、セーフガード、Claude Code・Enterprise での既定の扱いを整理する。"
impact: "価格据え置きで上位モデルに切り替わるため、既定のモデルを使っている組織は気づかないうちに挙動が変わる。Enterprise は管理者が許可するまで 5.6 が無効で、Opus 5.6 はデータ保持が必須になる点を先に確認したい。"
tags: ["claude", "opus-5-6", "sonnet-5-6", "モデル選定", "料金", "claude-code"]
status: "candidate"
relatedKnowledge: []
draft: false
---

## 要約

Anthropic が2026年12月21日、**Claude Opus 5.6** と **Claude Sonnet 5.6** を公開しました。Opus 5.5 / Sonnet 5.5 の後継で、価格は同じです。

- Opus 5.6: 入力 $4 / 出力 $20 per MTok
- Sonnet 5.6: 入力 $2 / 出力 $10 per MTok

Opus 5.6 はコーディングに加えて、視覚と空間認識が伸びました。FrontierCode 2.0 は 57.6%（Opus 5.5 は 47.3%）、Terminal-Bench 4.1 は 73.0%（69.2%）です。Sonnet 5.6 は FrontierCode 2.0 が 52.1%、Terminal-Bench 4.1 が 67.9% で、**Free プランの既定モデル**になりました。

## 何が変わったか

- 既定のモデルが 5.6 に上がります。Claude Code は同日の 2.1.354 で両モデルを既定にし、アカウントに保存した 5.5 の選択も 5.6 へ移ります。effort は medium から始まります。
- **Enterprise は管理者が許可するまで 5.6 が無効**で、それまでは 5.5 が既定のままです。
- 費用は一律ではありません。Anthropic の評価では、既定の effort で Opus 5.6 は Opus 5.5 と同程度か低い 1 タスクあたりのコストです。Sonnet 5.6 は Claude Code の既定設定で約10%高くなり、effort を Low にすると下げられます。
- 生物、サイバー、LLM の事前学習研究、暗号の領域にセーフガードがあり、該当しそうなリクエストは旧モデルへ振り替えられます。Anthropic 自身が「今は保守的で、誤検知がある」と明記しています。
- 12月21日〜1月3日は、対象の有料プランで利用上限が最大2倍になります。
- API には破壊的変更があります。詳しくは別記事「Opus 5.6 / Sonnet 5.6 の API 移行」にまとめました。

## 業務インパクト（一般企業向け）

最初に確認したいのは、自社の契約で Opus 5.6 が使えるかどうかです。**Opus 5.6 は 30 日のデータ保持が必須**で、ゼロデータ保持（ZDR）の契約は条件を満たす場合に限って使えます。保持できない組織で既定が 5.6 に上がると、リクエストがエラーになります。Claude Code では `ANTHROPIC_DEFAULT_OPUS_MODEL` で 5.5 に留められます。

Enterprise の管理者は、5.6 を許可する前に、データ保持の要件、Bedrock のリージョンごとの対応状況（EU・日本・豪州は 5.6 プロファイルが無い間は旧モデルのまま）、利用枠を確認します。Sonnet 5.6 は Free の既定にもなるため、社員が個人アカウントで触る機会も増えます。

## 副業・個人活用視点

個人の Pro / Max では、価格が変わらないまま上位モデルを使えます。ベンチマークの上では、Sonnet 5.6 の Low effort でも Sonnet 5.5 を上回るとされるため、日常のコーディングや文書作成は Sonnet 5.6 の Low から始めると費用を抑えやすいです。重い設計や長い自律作業だけ Opus 5.6 に切り替える使い分けが現実的です。

休暇期間の利用上限2倍は1月3日までです。長い作業を試すなら今のうちです。
