---
date: 2026-12-21
title: "GitHub Copilot に Claude Opus 5.6 / Sonnet 5.6 が GA、GPT-Ada が private preview"
service: "GitHub Copilot"
source: https://github.blog/changelog/2026-12-21-claude-opus-5-6-and-claude-sonnet-5-6-in-github-copilot/
fetched_at: 2026-12-28T10:10:00+09:00
published_at: 2026-12-21
date_precision: date-only
category: release
---

# 2026-12-21 GitHub Copilot に Claude Opus 5.6 / Sonnet 5.6 が GA、GPT-Ada が private preview

## 公式内容の日本語要約

Claude Opus 5.6 と Claude Sonnet 5.6 が GitHub Copilot で一般提供になった。Opus 5.6 は Copilot Pro+ / Max / Business / Enterprise、Sonnet 5.6 は Pro を含む全有料プランが対象。VS Code、Visual Studio、Copilot CLI、クラウドエージェント、Copilot アプリ、github.com、GitHub Mobile、JetBrains、Xcode、Eclipse のモデルピッカーから選べる。ロールアウトは段階的。課金は従量課金のプロバイダー定価。

**Opus 5.6 は Anthropic の安全性分類器を動かすためにデータ保持が既定で必要になる。** ZDR（zero data retention）対象の enterprise は通常の default model enablement に従うが、**それ以外の組織では Opus 5.6 は既定でオフ**で、管理者がデータ保持の通知を確認したうえで Copilot 設定の Opus 5.6 ポリシーを有効にしないと使えない。ZDR の申請は GitHub のアカウントチームへ依頼する（サポートでは可否判定も有効化もできない）。承認後も管理者による有効化は別途必要。保持されたデータは Anthropic のモデル学習には使われない。

**Sonnet 5.6 は従来どおり default model enablement に従う。** 管理者が全体既定を切っているか個別に無効化していない限り自動で有効になる。つまり**管理者が何もしなければ Sonnet 5.6 だけが入り、Opus 5.6 は入らない**という非対称が生じる。

同日、OpenAI の GPT-Ada が限定顧客向けの private preview として Copilot に入った。複雑で長時間の実装作業向けで、複数エージェントの協調による原因追跡を想定する。参加組織の管理者は Copilot 設定のモデルポリシーで利用者のアクセスを管理する。希望する組織はアカウントチーム経由で申請し、用途とキャパシティに応じて順次開放される。

## できるようになったこと

- Copilot の全クライアントで Claude Opus 5.6 / Sonnet 5.6 を選択できる。
- 管理者が Copilot ポリシー設定で Opus 5.6 / Sonnet 5.6 のアクセスを制御できる。
- private preview 参加組織では GPT-Ada をモデルポリシーで配布できる。

## 影響範囲

- 対象ユーザー: Opus 5.6 は Pro+ / Max / Business / Enterprise、Sonnet 5.6 は Pro 以上。GPT-Ada は private preview の Business / Enterprise のみ。
- 対象プラン: 従量課金（provider list pricing）での課金。
- API / UI / 管理者機能: **Opus 5.6 は ZDR 非対象組織では管理者の明示的な有効化が必須。** Sonnet 5.6 は自動有効。

## 教材化メモ

- **「新モデルが来た」ではなく「新モデルがデータ保持と引き換えに来た」が要点である。** Opus 5.6 を既定でオフにしているのは GitHub の判断ではなくモデル側の要件（安全性分類器の運用）で、同じ構造が Microsoft Copilot 側（12-22）と Claude Code 側（2.1.354）でも同時に出ている。**モデルの性能比較ではなく、データ保持の可否で選択肢が決まる**局面が増えている。
- **管理者が何もしないと Sonnet 5.6 だけ入る非対称は、default model enablement の設計をそのまま見せている。** 「既定で有効」は便利だが、要件の重い新モデルだけが例外化されることで、組織のモデル一覧が意図せず歪む。棚卸しの必要性を説明する材料になる。
- GPT-Ada は private preview で申請制のため、記事化しても読者が試せない。要点は「Copilot が OpenAI の長時間作業向けモデルも抱え込みつつある」というラインナップの話に留まる。

## 原文確認

- 公式見出し: Claude Opus 5.6 and Claude Sonnet 5.6 in GitHub Copilot / GPT-Ada is now in private preview for GitHub Copilot
- 公式URL: https://github.blog/changelog/2026-12-21-claude-opus-5-6-and-claude-sonnet-5-6-in-github-copilot/ 、 https://github.blog/changelog/2026-12-21-gpt-ada-is-now-in-private-preview-for-github-copilot/
- `github.blog` は直接取得が許可ドメイン外の 301 先で 403 のため Exa で取得した。公開時刻は changelog に日付しか無く date-only。
- 原文全文は公式ページで確認してください。
