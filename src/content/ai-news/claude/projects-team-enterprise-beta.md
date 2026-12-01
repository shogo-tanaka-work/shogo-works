---
title: "Claude の新しい projects が Team / Enterprise で beta に：1つの会話が作業をスレッドに分けて並列で進め、Team は 12/9 から既定で有効化が始まる"
tool: "claude"
toolLabel: "Claude"
date: 2026-11-30
sourceUrl: "https://claude.com/resources/articles/claude-projects-beta-on-team-and-enterprise"
summary: "Anthropic が、再設計した projects を Team / Enterprise プランで beta にした。各プロジェクトに「コーディネーター」の会話があり、依頼を投げるとスレッドへ振り分けて並列に実行する。クラウドスレッドは PC を閉じても動き続ける。従来の projects は classic projects として併存する。Team の対象組織では 2026-12-09 から既定で有効化が始まり、止めるには Owner が「Keep disabled」を選ぶ。Enterprise は Owner が有効にするまで無効。"
description: "新しい projects の仕組み、classic projects との関係、管理者の設定、使えない構成、課金と上限の注意点を整理する。"
impact: "Team の管理者は 12/9 までに、有効化するか止めるかを決める必要がある。HIPAA、ZDR、CMEK、Bedrock 経由の組織では使えない。プラン上限の消費が速いため、導入前に想定を持っておきたい。"
tags: ["claude", "projects", "Team", "Enterprise", "管理者設定", "ベータ", "claude-code"]
status: "candidate"
relatedKnowledge: []
draft: false
---

## 要約

Anthropic が **再設計した projects を Team / Enterprise プランで beta** にしました（Claude 公式ブログとヘルプセンターのリリースノートで 2026-11-30 に告知）。

従来の projects は、チャットをまとめて files や指示を持たせる「フォルダ」でした。新しい projects は、**1つの長く続く会話（コーディネーター）に依頼を投げると、Claude が作業ごとにスレッドを作り、並列で進める**形に変わります。スレッドはプロジェクトの指示を引き継ぎ、クラウドで動くスレッドはメモリも参照するため、決めたことが次のスレッドへ伝わります。PC を閉じても処理は続き、終わった作業と、人の返答待ちの作業は1か所で見られます。Web、デスクトップ、モバイルから操作できます。

従来の projects は **classic projects** という名前で併存します。新旧は同じ一覧に並び、classic のアップグレードは任意です。

この発表で組織の担当者が先に動くべき点は、機能より**日付**です。Team の対象組織では、**2026-12-09 から既定で有効化が始まります**。止めたい場合は、その前に Owner が設定で「Keep disabled」を選びます。

## 何が変わったか

- 新規プロジェクトは **コーディネーターの会話＋スレッド**で構成される。Chat タブと Code タブのどちらからも作れる
- 新規プロジェクトは作成者本人のものになり、**他のメンバーとは共有されない**
- classic projects は従来どおり動く。アップグレードは作成者のみ可能で、**元の project は archive される**（後で復元できるが、新しい側の作業は戻らない）。共有済みのものや、独自のデータ保持設定がある組織はアップグレードできない
- 管理者設定は **Organization settings > Projects の「Project coordinator」**
  - **Team**: 対象組織で 2026-12-09 から既定で有効化が始まる。Owner / Primary Owner が事前に「Keep disabled」を選べる
  - **Enterprise**: Owner が有効にするまで無効
- 前提設定: 「Chat and Cowork unified」（Team は 12/1 に既定で有効化。管理者が「Keep disabled」を選んだ場合を除く）と、Claude Code cloud sessions の有効化
- PC 上でスレッドを動かす場合は、Organization settings > Claude Code で Remote Control を有効にする（Team / Enterprise では既定でオフ）
- **使えない組織**: HIPAA 対応構成、Zero Data Retention（Claude Code を含む）、顧客管理の暗号鍵（CMEK）、一部のデータ保持設定、Amazon Bedrock など第三者経由で Claude を使う組織
- Enterprise では、コストコードなどを付けられるプロジェクトタグ（beta）に対応する
- 現時点ではデータエクスポートに新しい projects は含まれない

## 業務インパクト（一般企業向け）

**Team の管理者は、12/9 より前に「有効にする」か「止める」かを決めてください。** 何もしなければ、対象の組織では既定で有効になります。止めておいて後から有効にすることもできるので、棚卸しの時間を稼ぐ目的で一度「Keep disabled」を選ぶのは合理的です。

**上限の消費に注意が必要です。** 公式は、プロジェクトは1つのチャットより速くプラン上限を使うと説明しています。複数のスレッドが並列で動くためです。価格は変わりませんが、Chat タブで作ったプロジェクトは Cowork として、Code タブで作ったものは Claude Code として課金・計上されます。部署ごとの利用量を見ている組織は、**どちらのタブで作るかを運用ルールに入れる**と集計が崩れません。

**データの扱いを確認します。** ZDR、HIPAA 構成、CMEK のいずれかを使っている組織は、そもそも対象外です。「有効にしたのに画面に出ない」という問い合わせの多くは、この構成が原因になります。また、新しい projects はエクスポートに含まれないため、**記録を残す義務がある部署は、スレッドの成果物を別の場所へ残す運用**を併せて決めてください。

**共有の考え方が変わります。** 新規プロジェクトは作成者だけのものです。従来の「チームの共有フォルダ」の感覚で使うと、引き継ぎができません。共有が必要なものは classic のまま残すか、成果物を共有場所へ出す前提で使い分けます。

## 副業・個人活用視点

個人向けプラン（Pro / Max / Ultra）では、同じ新版 projects を段階的に展開中で、公式の Code ドキュメントは公開 beta として案内しています（見えない場合はウェイトリスト）。今回の Team / Enterprise の発表は、**同じ仕組みが組織向けにも広がった**という位置づけです。

使いどころの例は、複数の小さな作業が同時に走る案件です。公式ブログは、ライブラリの移行を例に挙げています。移行作業をスレッドに分け、途中で見つかった不具合を同じ会話に投げ込めば、プロジェクトの指示に沿って別スレッドで直してくれます。副業で複数のクライアント案件を持つ人は、**案件ごとにプロジェクトを分け、指示（ブランチ方針、納品形式など）を最初に1回だけ書く**使い方が合います。

ただし、並列で動く分だけ上限の消費は速くなります。無料枠に近い使い方をしている人は、最初は1つのプロジェクトで小さく試して、消費の速さを確認してから広げてください。

## 参考

- 公式ブログ: https://claude.com/resources/articles/claude-projects-beta-on-team-and-enterprise
- 管理者向けヘルプ: https://support.claude.com/en/articles/18672918-turn-on-the-new-version-of-projects-for-your-team-or-enterprise-organization
- リリースノート（2026-11-30）: https://support.claude.com/en/articles/12138966-release-notes
