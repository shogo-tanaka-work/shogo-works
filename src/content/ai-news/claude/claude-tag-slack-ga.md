---
title: "Claude Tag が Slack で一般提供：Team / Enterprise プランで @Claude にタスクを任せられる"
tool: "claude"
toolLabel: "Claude"
date: 2026-12-08
sourceUrl: "https://support.claude.com/en/articles/12138966-release-notes"
summary: "Claude Tag in Slack が Team と Enterprise プランで一般提供になった。Claude を追加したチャンネルでタグ付けして作業を任せられる。2026-06 の Research Preview から約半年での GA で、12-07 には管理者向けの読み取り専用 GitHub アクセスも追加されている。"
description: "公式の更新履歴に基づく短報。提供対象は Team / Enterprise。直前の更新として、読み取り専用の GitHub リポジトリ参照を管理者が許可できるようになっている。"
impact: "Research Preview では導入を見送っていた組織が、本番運用の対象として検討できる段階になった。権限設計と利用範囲の決定が次の論点になる。"
tags: ["claude", "slack", "enterprise", "agent", "ga"]
status: "candidate"
relatedKnowledge: []
draft: false
---

## 要約

Anthropic は 2026-12-08、**Claude Tag in Slack を Team と Enterprise プランで一般提供（GA）**にしました。Claude を追加したチャンネルでタグ付けすれば、作業を任せられます。2026-06-23 に Research Preview として始まった機能が、GA に移った形です。

本記事は、公式サポートサイトの更新履歴の記載に基づく短報です。履歴の記載は短く、詳細な制限や料金上の扱いは確認できていません。導入判断では公式ヘルプの該当ページを確認してください。

## 何が変わったか

- Claude Tag in Slack が Team / Enterprise プランで GA（Research Preview の終了）
- 直前の 2026-12-07 には、管理者が「読み取り専用の GitHub アクセス」を許可できるようになった。Slack 上で GitHub リポジトリについて Claude に質問できるが、Claude はリポジトリを変更できない

## 業務インパクト（一般企業向け）

Research Preview の間は、「試用はしても本番の業務フローには入れない」という扱いが妥当でした。GA により、チームの依頼窓口として Slack の Claude を正式に位置づける検討ができます。

導入前に決めておくことは次の3点です。

1. **どのチャンネルに追加するか**: 機密情報を含むチャンネルへ無条件に追加しない。まず部門横断の問い合わせ窓口など、影響範囲が限られたところから始める
2. **何を任せるか**: 調査、要約、下書きなどの読み取り中心の作業から始め、書き込みを伴う作業は後から
3. **GitHub の扱い**: 読み取り専用の許可は、開発チームでの「コードの所在を聞く」用途に向く。変更権限とは分けて判断する

Slack は会話が残る場であり、依頼の経緯がそのまま記録されます。この性質は、AI に任せた作業の追跡性という点で利点になります。

## 副業・個人活用視点

Team プラン以上が前提のため、個人利用ではなく、クライアントの Slack 環境に導入支援をする場面で効きます。

導入支援をするなら、「Claude を入れる」だけでなく、**チャンネル単位の利用ルール**（追加してよいチャンネル、任せてよい作業、確認が必要な作業）を文書として納めると価値が出ます。GA 直後は運用例が少ないため、小さな導入事例を作り、手順と注意点を記録しておくと、次の提案の材料になります。
