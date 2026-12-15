---
date: 2026-12-11
title: "GPT-6.3 Astra が GA / 利用レポートの数え方が変わり cloud agent 件数が下がる（2026-12-10 分から）/ 1月に AI adoption phases v2"
service: "GitHub Copilot"
source: https://github.blog/changelog/2026-12-11-two-fixes-to-copilot-usage-reporting-ga
fetched_at: 2026-12-14T09:55:00+09:00
published_at: 2026-12-11T00:36:06Z
date_precision: timestamp
category: policy
---

# 2026-12-11 GPT-6.3 Astra GA / 利用レポートの再集計

## 公式内容の日本語要約

**GPT-6.3 Astra が GitHub Copilot で GA。** エージェント型のコーディング、長時間タスク、ターミナル作業向けで、社内の初期評価では GPT-6.2 Astra と同等以上のターミナルタスク解決率を、著しく少ないトークン数とステップ数で達成した。code review では GPT-6.1 Sol の約2倍の実在する問題を検出した。**課金はプロバイダのリスト価格で usage-based billing。** Pro+ / Max / Business / Enterprise が対象で、VS Code / Visual Studio / Copilot CLI / coding agent / Copilot app / github.com / GitHub Mobile / JetBrains / Xcode / Eclipse のモデルピッカーから選べる。ロールアウトは段階的。**default model enablement の下では、管理者がグローバル既定を切っているか当該モデルを明示的に無効化していない限り、新モデルは自動で有効になる。**

**利用レポートの数え方が2点変わった。** (1) **Copilot code review が cloud agent の活動として数えられていたバグを修正**。`used_copilot_cloud_agent` とその別名 `used_copilot_coding_agent`、cloud agent の active-user 件数は cloud agent の利用だけを含むようになった。(2) **1回のレビューは裏で複数セッションに分かれることがあり、それぞれが数えられていた。** 今後は `code_review` クライアントの `session_count` で1レビュー＝1セッションになる。

- **2026-12-10 分のレポートから cloud agent 件数と code review セッション件数が下がる。** 実際の利用量は変わっていない
- **課金は影響を受けない。** リクエスト数、トークン合計、`ai_credits_used` は変わらない
- **過去に報告された日はそのまま。** 補正は 2026-12-10 以降に適用されるため、28日レポートと週次・月次合計は当面、旧カウントと補正後カウントが混在する。傾向比較は28日を空けてから行う
- **使えるセッション ID が無いリクエストは、どのクライアントでも `session_count` に数えられなくなった**（リクエスト数とトークン合計には従来どおり含まれる）
- **2027-01 に AI adoption phases を更新する。** Phase 1（Code first）は不変、Phase 2（Agent use）は cloud agent / code review / Copilot CLI の利用、Phase 3（Agent first）は Copilot app または VS Code の Agents window の利用。**Phase 3 は Phase 2 のツールを何個使っているかではなく、どのエージェントツールを使っているかで決まる。** 新しい phases で計算したレポートは `ai_adoption_phase.version` が `v2` になる。過去の日は `v1` のままで再計算されない

## 影響範囲

- 対象ユーザー: Copilot Business / Enterprise の管理者・課金担当、利用指標を社内レポートへ取り込んでいる組織
- 対象プラン: Astra は Pro+ / Max / Business / Enterprise
- API / UI / 管理者機能: Copilot usage metrics API とエクスポート、モデルポリシー

## 教材化メモ

- **「数え方が変わったが利用量は変わっていない」変更は、社内レポートでいちばん誤解される類である。** 12-10 以降に cloud agent の利用者数が落ちたグラフを見せると、導入が後退したと読まれる。先に「補正である」と告知しておかないと、説明に時間を取られる。
- **28日ウィンドウの混在期間が明示されている点を活用する。** 傾向比較は28日空けるという公式の指示があるので、週次で前週比を出している運用は年明けまで注記を付けるのが正しい。
- **default model enablement の既定有効は、モデル追加のたびに効く。** Astra のような大型モデルが自動で有効になる構成は便利だが、「組織が検証していないモデルが選べる」状態である。Copilot Fusion の管理者許可リストと同じ論点で、モデルの棚卸しをどの単位で行うかを決めておく必要がある。

## 原文確認

- 公式見出し: GPT-6.3 Astra in GitHub Copilot / Improvements to GitHub Copilot usage reporting
- 公式URL: https://github.blog/changelog/2026-12-11-gpt-6-3-astra-in-github-copilot 、 https://github.blog/changelog/2026-12-11-two-fixes-to-copilot-usage-reporting-ga
