---
title: "Cloudflare Workers で gRPC API を直接構築可能に。双方向ストリーミングにも対応"
tool: "cloudflare"
toolLabel: "Cloudflare"
date: 2026-12-23
sourceUrl: "https://developers.cloudflare.com/changelog/post/2026-12-23-grpc-on-workers/"
summary: "Cloudflare Workers 上で gRPC API を実装し、既存の gRPC サービスを呼び出し、全二重を含む双方向ストリーミングができるようになった。gRPC サーバーをコンテナで動かす必要はなく、fetch() ハンドラで実装できる。"
description: "Workers での gRPC 対応の内容と、使い始めの手順を整理する。"
impact: "モバイルバックエンドや既存 gRPC 基盤を、コンテナなしで Workers に寄せる選択肢が増える。クライアントは既存の gRPC クライアントのまま使える。"
tags: ["cloudflare", "workers", "grpc", "streaming"]
status: "candidate"
relatedKnowledge: []
draft: false
---

## 要約

Cloudflare が、**Workers 上で gRPC API を直接構築・実行できるようにしました**。既存の gRPC サービスの呼び出しや、メッセージを双方向にリアルタイムで流すストリーミングも扱えます。クライアントとサーバーは、HTTP/2 上のネイティブ gRPC をそのまま使えます。

これまで gRPC サーバーを Cloudflare に置くには、Cloudflare Containers でサーバーを動かすか、Spectrum を設定する必要がありました。今回は Worker の `fetch()` ハンドラにメソッドを実装するだけで済みます。コンテナイメージのデプロイも要りません。

## 何が変わったか

- **4種類の gRPC メソッドすべてに対応**します。全二重の双方向ストリーミングも含み、どちら側も相手の送信完了を待たずにメッセージを送れます。
- **gRPC と gRPC-Web を Cloudflare が相互変換**します。Worker 側は Fetch API の流儀で gRPC-Web を扱います。
- ネイティブ gRPC のリクエストを受けるには、**zone で gRPC を有効にし**、Worker の `fetch()` で gRPC-Web を処理します。
- ネイティブ gRPC サーバーを呼ぶときは、gRPC-Web クライアントからのリクエストに `cf.grpcWeb` を `"convert"` に設定します。
- 公式は、Connect-ES を使った TypeScript の双方向ストリーミング例と、gRPC on Workers のサンプルを用意しています。

changelog が挙げる用途は、既存の Swift / Kotlin の gRPC クライアントを使うモバイルバックエンド、メソッドを1つずつ Workers へ移す段階的な移行、ブラウザの HTTP リクエストを受けて gRPC サービスを呼び JSON で返す構成、デバイスのテレメトリ受信と指示の返送のような対話型 API です。

## 業務インパクト（一般企業向け）

gRPC のバックエンドをコンテナで運用している組織は、認証やルーティングだけを先に Workers へ載せ、メソッド単位で移していく進め方を検討できます。コンテナ運用の手間が減る可能性がありますが、既存サービスの全機能が載るとは限りません。

changelog には、対応プランや制限値、料金への影響が書かれていません。本番移行の前に、Workers のリクエスト時間やストリームの継続時間の制限が自社のユースケースに合うかを、公式ドキュメントで確認してください。

## 副業・個人活用視点

モバイルアプリの個人開発で、gRPC クライアントはそのままにバックエンドだけを Workers に置く構成を試せます。サーバーを借りずに済む点が利点です。まず公式サンプルの `Chat` メソッド（名前を送るたびに挨拶を返す双方向ストリーミング）を動かし、全二重の挙動を確かめるのが手早い入り方です。
