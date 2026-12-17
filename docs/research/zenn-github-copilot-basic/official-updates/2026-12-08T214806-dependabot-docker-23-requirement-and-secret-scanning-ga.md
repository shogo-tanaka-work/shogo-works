---
date: 2026-12-08
title: "【期限つき】Dependabot セルフホストランナーに Docker 23+ が必須（2027-02-01）/ 1年無活動リポジトリのアラート停止 / ワークフローログの秘密情報検出 GA"
service: "GitHub Copilot"
source: https://github.blog/changelog/2026-12-08-dependabot-will-require-docker-v23-or-higher-ga
fetched_at: 2026-12-14T09:45:00+09:00
published_at: 2026-12-08T21:48:06Z
date_precision: timestamp
category: incident
---

# 2026-12-08 Dependabot の Docker 23 必須化ほか

## 公式内容の日本語要約

**2027-02-01 から、Docker を使うセルフホストランナー上の Dependabot 更新は Docker Engine 23.0.0 以上を必須とする**（23.0.0 は 2023-02 リリース）。エアギャップ環境で Dependabot イメージを手動 pull するマシンも同じ要件に入る。**発効後は古い Docker 上の Dependabot ジョブが失敗する。** Actions Runner Controller を `dind` モードで使う場合は `docker:dind` イメージのバージョンを確認する。chart 既定の未固定タグはすでに要件を満たす。

**同日、1年間活動のないリポジトリの Dependabot アラートが停止される仕様が GA になった。** 既存アラートは削除ではなくアーカイブへ移り、どのブランチ・タグへの push でも自動復旧して1年の計測が再開する。活動の判定は push / リポジトリ作成 / アラートの有効化。**強制したセキュリティ設定で Dependabot アラートを有効にしているリポジトリと、リポジトリ管理者に有効・無効の切替を許していない enterprise のリポジトリは対象外。** github.com の全プランとデータレジデンシー付き Enterprise Cloud が対象で、Enterprise Server は対象外。

秘密情報まわりも同日3件。**Actions ワークフローログの secret scanning アラートが GA**（有効化後に完了した実行のみ対象。既存ログは走査しない。汎用パターン・カスタムパターン・AI 検出は含まない。private / internal では1シークレット種別あたりワークフロー毎に最大10アラート）。enterprise 設定の Policies > Advanced Security で既定オフ。**アラートはログから鍵を削除しないため、検出されたら鍵のローテーションと同一ワークフローの他実行の確認が必要。** ほかに、カスタムパターンの dry run を REST API で開始・監視・取消できるようになり（1リクエストで最大100パターン）、Lightfield 検出器の追加と Google 検出器の誤検出削減が入った。

## 影響範囲

- 対象ユーザー: セルフホストランナーで Dependabot を回している組織、長期放置リポジトリを持つ組織、GitHub Secret Protection / Advanced Security 利用者
- 対象プラン: github.com 全プラン（アラート停止）、Enterprise Cloud + Secret Protection / GHAS（ログ走査）
- API / UI / 管理者機能: enterprise ポリシー、REST API

## 教材化メモ

- **本週の唯一の期限つき告知である（2027-02-01、残り49日）。** Docker 23 は2023年2月のリリースで、要件自体は緩い。問題は「セルフホストランナーの Docker バージョンを誰も見ていない」構成が実在することで、発効日に依存更新が静かに止まる。
- **アラートの自動停止は「放置の可視化」と「見落とし」の両面を持つ。** アーカイブされるだけなので失われはしないが、1年放置のリポジトリこそ脆弱性が溜まる。強制セキュリティ設定で有効にしておけば対象外になる点が実務上の回避策である。
- **ワークフローログの検出が GA になったことは、「ログは秘密情報の保管場所になりうる」という前提の確認である。** マスキングは既存で全員に効くが、マスキングを抜けた鍵だけがアラートになる。つまりアラートが出た時点で既に露出済みであり、対応はローテーション以外にない。

## 原文確認

- 公式見出し: Dependabot self-hosted runners will require Docker 23+ / Dependabot alerts now pause on inactive repositories / Secret scanning for GitHub Actions workflow logs is generally available / Manage custom pattern dry runs via REST API / New Lightfield detector, fewer Google false positives
- 公式URL: https://github.blog/changelog/2026-12-08-dependabot-will-require-docker-v23-or-higher-ga
