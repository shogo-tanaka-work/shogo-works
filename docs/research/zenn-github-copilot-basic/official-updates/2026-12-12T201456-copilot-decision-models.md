---
date: 2026-12-12
title: "判定専用モデル（decision models）が SDK と全クライアントから使える（公開プレビュー）"
service: "GitHub Copilot"
source: https://github.blog/changelog/2026-12-12-decision-models-in-github-copilot-cli-and-sdk
fetched_at: 2026-12-14T10:00:00+09:00
published_at: 2026-12-12T20:14:56Z
date_precision: timestamp
category: release
---

# 2026-12-12 Copilot の decision models

## 公式内容の日本語要約

**decision models が公開プレビューで、Copilot SDK と全クライアントからプログラム的に使えるようになった。** エージェントや自動化ワークフローでは「この issue はエスカレーションが必要か」「どのツールやワークフローを選ぶか」「出力を採点する」といった高速な分類・振り分けの呼び出しが必要になるが、これらに完全なチャットのターンを消費したくない。decision models は yes-no / 多肢選択 / 採点の構造化された問いに、**回答ごとの確率を付けて1パスで答える**。

- **Copilot SDK**: `decisions.ask` RPC で、共有コンテキストに対して**1リクエスト最大32問**の構造化された問いを投げられる。利用できる decision model は `models.list` で確認でき、`gpt-6-luna-decisions` と `microsoft-decision-1-1` が含まれる
- **任意のクライアント / ワークフロー**: `copilot -p` に `--decision`（boolean または多肢選択）を付け、標準入力をパイプで共有コンテキストとして渡すとヘッドレスで呼べる。出力は簡潔なテキストまたは JSONL で、スクリプト・skills・ワークフローから扱える
- **提供範囲**: 全 Copilot プランで公開プレビュー。プログラム的・ヘッドレス用途向けで、**対話のモデルピッカーには出てこない**

## 影響範囲

- 対象ユーザー: Copilot SDK / CLI で自動化を書いている開発者
- 対象プラン: 全 Copilot プラン（公開プレビュー）
- API / UI / 管理者機能: SDK の `decisions.ask`、`copilot -p --decision`

## 教材化メモ

- **「判定にチャットのターンを使わない」という設計の実例である。** エージェントのループには、分類・振り分け・採点のような、文章生成を必要としない呼び出しが大量に混ざる。それを同じ会話モデルで処理すると、コストとレイテンシだけでなく文脈も汚れる。1リクエスト32問という上限は、ループ1周ぶんの判定をまとめて済ませる想定だとわかる。
- **回答ごとの確率が返る点が、通常のモデル呼び出しとの決定的な違いである。** 確率が取れると閾値を外に出せるので、「曖昧なら人間へ回す」分岐を判定ロジックの外側に書ける。LLM-judge を自作している構成は、この部分を自前のプロンプトで持たなくてよくなる。
- **モデルピッカーに出ないことは、利用者からは見えない課金経路が増えることを意味する。** 自動化が回す分の消費は、対話の利用指標には現れにくい。
- **同週の Copilot Fusion（ターンごとのモデル選択）と programmatic tool calling（モデルがコードを書いてツールを連鎖）と合わせると、GitHub は「モデル呼び出しの粒度を細かく分ける」方向を3本同時に出している。**

## 原文確認

- 公式見出し: Decision models in GitHub Copilot
- 公式URL: https://github.blog/changelog/2026-12-12-decision-models-in-github-copilot-cli-and-sdk
