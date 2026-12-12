---
title: "Cloudflare が Clef 2 を Workers AI で提供：決定モデルの第2世代、画像は最大32枚、価格は据え置き"
tool: "cloudflare"
toolLabel: "Cloudflare"
date: 2026-12-11
sourceUrl: "https://developers.cloudflare.com/changelog/post/2026-12-11-clef-2-workers-ai/"
summary: "Cloudflare のオープンウェイト決定モデル Clef の第2世代 `@cf/cloudflare/clef-2` が Workers AI に登場した。精度と速度が上がり、1リクエストの画像が4枚から32枚に増えた。API と価格は Clef と同じ。"
description: "入力100万トークンあたり $0.24、出力は無料。重みは Hugging Face で Apache 2.0。音声・動画は非対応で、その場合は Clef-omni を使う。"
impact: "分類・ルーティング・ツール選択のような「判定」処理を、生成モデルより低コストで置き換えられる。モデル ID の変更だけで Clef から移行できる。"
tags: ["cloudflare", "workers-ai", "clef", "open-weight", "multimodal"]
status: "candidate"
relatedKnowledge: []
draft: false
---

## 要約

Cloudflare は 2026-12-11、決定モデル（decision model）Clef の第2世代 `@cf/cloudflare/clef-2` を Workers AI で公開しました。Clef は文章を生成するのではなく、与えた状態（テキスト、JSON、画像）に対する複数の質問へ、1回の呼び出しで答える形式のモデルです。10月に Clef と Clef-flash が出ており、今回はその後継です。

重みは Hugging Face で Apache 2.0 として公開されています。新しい mixture-of-experts の Qwen4 を土台にし、分類・推論・ツール呼び出しで Clef から大きく伸びたと説明しています。以下の数値は Cloudflare の自社測定です。

## 何が変わったか

- **精度**: 公式の比較表で、MMLU-Pro は 66.0（Clef）から 91.0、Amazon ESCI は 57.4 から 72.9、PhishNChips は 79.4 から 99.8。一方、ToolRet は 69.1 から 65.3 に下がっている
- **速度**: 一般的なリクエストで約100ms。入力が長い8つのベンチマークでは Clef の1.9〜2.7倍速い
- **画像**: 1リクエストで最大32枚（Clef は4枚）。画像ごとに別の回答がほしい場合は12枚まで
- **API と価格**: System One API は Clef と同じ。入力100万トークンあたり $0.24、出力は課金なし。質問の種類（`noul`、`choice`、`score`）、64問の上限、レスポンス形式も同じ
- **移行**: モデル ID を `@cf/cloudflare/clef-2`、`model` セレクタを `clef-2` に変えるだけ。Workers AI バインディング（`env.AI.run()`）、REST の `/ai/run`、AI Gateway 経由で呼べる
- **非対応**: 音声と動画。必要な場合は Clef-omni を使う

## 業務インパクト（一般企業向け）

問い合わせの振り分け、不正・フィッシング判定、商品情報の照合のような「選択肢から選ぶ」処理を、汎用の生成モデルで行っている場合は、置き換えの候補になります。出力トークンが課金されず、応答も短いため、処理件数が多い業務ほど差が出ます。

移行時の確認点は次のとおりです。

1. 自社データで Clef と Clef 2 を比較する。公式表でも ToolRet のように下がる項目があり、全項目で上がるわけではない
2. Apache 2.0 の重みが使えるので、データの所在要件がある場合は自社環境で動かす選択肢も検討する
3. 比較表は Cloudflare 自身の測定と、他社の公表値を並べたもの。調達判断には自社評価を使う

## 副業・個人活用視点

出力が無料で入力も安いため、個人開発でも、問い合わせフォームの自動分類やスクリーンショットの内容判定を低コストで組み込めます。1リクエストに最大32枚の画像を渡せるので、出品写真や書類ページの一括チェックのようなツールを小さく作れます。

回答は確率やスコアで返るため、しきい値の決め方が品質を左右します。本番に出す前に、手元のサンプルで誤判定の傾向を確認してください。
