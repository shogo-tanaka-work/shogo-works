---
title: "Claude Code の experimental advisor が 2027年1月5日に既定でオフ。使い続けるには環境変数が必要"
tool: "claude-code"
toolLabel: "Claude Code"
date: 2026-12-21
sourceUrl: "https://claude.com/changelog/claude-code-advisor-turns-off-by-default"
summary: "Claude Code の experimental advisor（強いモデルに助言を求める機能）が、Anthropic の API とアプリ経由では 2027年1月5日にオフになる。AWS Marketplace 経由の Enterprise は 1月20日。使い続けるには CLAUDE_CODE_ENABLE_DEPRECATED_ADVISOR=1 を設定する。推奨は、単一の強いモデルを選ぶか、サブエージェントに別モデルを指定すること。"
description: "advisor の終了日、例外、残し方、代替手段を整理する。"
impact: "advisor を設定に組み込んでいるチームは、期限までに外すか、環境変数で残すかを決める。残す場合は利用上限や課金に advisor の分が乗る。"
tags: ["claude-code", "advisor", "deprecation", "settings"]
status: "candidate"
relatedKnowledge: []
draft: false
---

## 要約

Anthropic が、Claude Code の **experimental advisor を 2027年1月5日にオフにする**と告知しました。advisor は、メインのモデルが作業の要所で、より強いモデルに助言を求める機能です。公式の説明では、モデルが大きく進歩したため、ほとんどの作業で第二のモデルの助言が不要になったことが理由です。

告知の日付は12月21日で、日次の窓では前回分に当たりますが、前回の巡回では拾えていませんでした。期限のある告知なので、今回記事化します。

## 何が変わったか

- 終了日は、Claude のサブスクリプションと Anthropic Console のアカウントで **2027年1月5日（UTC）** です。AWS Marketplace 経由で課金される Enterprise 組織は **1月20日（UTC）** です。
- Claude Platform on AWS と Claude Models on Google Cloud（Anthropic managed）は、Claude Code v2.1.353 以降で **1月20日（UTC）** です。それ以前のバージョンでは自分でオフにします。
- 対象は CLI、Claude Desktop、VS Code です。Amazon Bedrock、Google Cloud の Agent Platform、Microsoft Foundry では、もともと使えません。
- 当面は、環境変数 `CLAUDE_CODE_ENABLE_DEPRECATED_ADVISOR=1` を設定して Claude Code を再起動すると使い続けられます。この変数は v2.1.353 以降が必要です。
- 公式の推奨は、`/model` で単一の強いモデルを選ぶことです。第二の意見が欲しいときは、そのモデルを指定したサブエージェントを使うよう Claude に頼みます。
- 残す場合、advisor の呼び出しは、プランの利用上限に数えられるか、プランとモデルによって課金されます。
- すぐにやめたい場合は `/advisor off` です。`CLAUDE_CODE_DISABLE_ADVISOR_TOOL=1` で機能ごと無効にできます。

## 業務インパクト（一般企業向け）

共有設定やテンプレートに `advisorModel` や `--advisor` を入れているチームは、期限までに外すか残すかを決めます。何もしなければ1月5日に動きが変わりますが、助言なしでも動く設計なので、止まることはありません。品質を比べたうえで外すのが無難です。

残す場合は、advisor の利用が上限や請求に加わるため、利用状況（`/usage`）を見て費用対効果を確かめます。

## 副業・個人活用視点

個人で advisor を使っている人は、1月5日までに、メインのモデルを1段強いものにするか、難所だけサブエージェントに別モデルを指定する運用へ移します。環境変数で残す選択もありますが、廃止予定の機能なので、新しい設定を足すのは避けます。
