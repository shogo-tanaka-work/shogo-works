---
date: 2026-12-01
title: "Copilot の組織別モデルターゲティングルールが廃止、2027-01-12 にサポート終了と自動移行"
service: "GitHub Copilot"
source: https://github.blog/changelog/2026-12-01-deprecation-of-org-model-targeting-rules-preview
fetched_at: 2026-12-07T09:45:00+09:00
published_at: 2026-12-01T22:10:45Z
date_precision: timestamp
category: incident
---

# 2026-12-01 組織別モデルターゲティングルールの廃止

## 公式内容の日本語要約

github.com と GHE.com の Copilot Business / Copilot Enterprise で提供していた **targeted organization model rules（組織別モデルターゲティングルール）のプレビューを終了する**。サポート終了は **2027-01-12**。

**キーとなる日付**

- **2026-12-01**: ターゲティングルールを使っていない enterprise は、新規に使い始められなくなる
- **2027-01-12**: GitHub が残っているルールを移行し、機能自体を削除する

**2027-01-12 に GitHub が行う移行**

- モデルを有効化しているルールごとに、そのルールが指定する各 organization でそのモデルを `Enabled` に設定する
- enterprise 側でそのモデルを無効化している場合は、enterprise 設定を「Let organizations decide」に変え、他のすべての organization でそのモデルを `Disabled` に設定する
- その後、モデルを optional にするルールを含め、すべてのルールを削除する

自分で先に移行する場合は、各 organization のモデル設定または enterprise のモデル設定を直してからルールを削除する。**enterprise teams mode preview でモデルポリシーを運用している場合、ターゲティングルールは現時点で無効**のため対応は不要。2027-01-12 より前に enterprise teams mode を切れば、既存ルールを自分で移行できる。同日以降に切った場合は、モデルアクセスの復元はベストエフォートになる。

## できるようになったこと

- 機能追加ではなく廃止。モデルポリシーは organization 単位の設定か enterprise teams mode へ寄せる

## 影響範囲

- 対象ユーザー: Copilot Business / Copilot Enterprise の enterprise owner・organization owner
- 対象プラン: Copilot Business / Copilot Enterprise（github.com / GHE.com）
- API / UI / 管理者機能: Copilot のモデルポリシー設定
- **期限**: 2027-01-12。放置しても自動移行されるが、**enterprise 側で無効化しているモデルがある構成では enterprise 設定が「Let organizations decide」へ書き換わり、ルール外の organization は Disabled になる**。意図しない権限分布になる前に自分で移行するのが安全

## 教材化メモ

記事化しない（週次確認ソースの記録のみ）。**「自動移行が用意されている廃止」でも、移行後の状態が今と同じとは限らない**例として使える。GitHub 側は「ユーザーが同じモデルへアクセスし続けられるよう設計した」と書いているが、実際には enterprise 設定が別の値へ書き換わる。ターゲティングルールという**横断的な例外の表現**を、organization 単位の設定という**粒度の粗い表現**へ畳むため、情報が落ちる。ポリシーを階層で表現する設計では、上位の例外機構が消えたときに例外が平準化される方向へ崩れる、という形で説明できる。前週の「課金先の既定が organization へ変わる（2026-12-30）」と並べると、Copilot の統制レイヤーが organization 単位へ寄せられている流れが見える。

## 原文確認

- 公式見出し: Targeted organization model rules are closing down
- 公式URL: https://github.blog/changelog/2026-12-01-deprecation-of-org-model-targeting-rules-preview
- 原文全文は公式ページで確認してください。
