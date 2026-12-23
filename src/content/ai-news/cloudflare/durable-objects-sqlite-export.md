---
title: "Durable Objects の SQLite を cf CLI で書き出してローカルで調査できるように"
tool: "cloudflare"
toolLabel: "Cloudflare"
date: 2026-12-22
sourceUrl: "https://developers.cloudflare.com/changelog/post/2026-12-22-durable-objects-export/"
summary: "SQLite バックエンドの Durable Object について、オブジェクトを起こさず、デバッグ用エンドポイントもデプロイせずに、データベースを .sqlite ファイルとして書き出せるようになった。cf CLI 1.2.0 以降では過去30日の任意時点も書き出せる。直近の書き込みが含まれない場合がある点に注意が要る。"
description: "Durable Objects のデータベース書き出し機能の使い方と制約を整理する。"
impact: "本番の Durable Object で起きた不具合を、ロジックを動かさずにデータだけ手元で調べられる。権限と監査ログの扱いを先に決めておく必要がある。"
tags: ["cloudflare", "durable-objects", "sqlite", "cli", "debugging"]
status: "candidate"
relatedKnowledge: []
draft: false
---

## 要約

Cloudflare が、**SQLite バックエンドの Durable Object のデータベースを書き出して、ローカルで調べられる機能**を公開しました。書き出しはオブジェクトを起こさず、アプリのコードも動かしません。デバッグ用のエンドポイントを別途デプロイする必要もありません。

たとえば、デプロイ後に特定のチャットルームだけクエリが失敗するとき、そのルームのデータベースを書き出して、列が足りていないかをローカルの SQLite クライアントで確かめられます。

## 何が変わったか

- `cf` CLI 1.0.0 以降で、Worker、Durable Object クラス、`getByName()` に渡した名前を指定して書き出せます。例は `cf durable-objects export --worker my-worker --class ChatRoom --name lobby` で、カレントディレクトリに `lobby.sqlite` が書かれます。
- `cf` 1.2.0 以降では `--bookmark` または `--timestamp` を付けると、**過去30日以内の任意の時点**の状態を、稼働中のオブジェクトを戻したり変更したりせずに書き出せます。
- `--output` でファイル名、`--id` で `newUniqueId()` 由来の64桁の16進 ID、`--jurisdiction`（`eu` / `us` / `fedramp`）、`--namespace-id` を指定できます。
- REST API は `GET /accounts/{account_id}/workers/durable_objects/namespaces/{namespace_id}/export` です。`main.sqlite` と `main.sqlite-wal` を含む ZIP を返します。API を直接使う場合は、2つのファイルを一緒に保ったまま開きます。
- 書き出したファイルを編集しても元のオブジェクトは変わりません。ファイルの取り込みや復元の機能は追加されていません。

## 制約と注意

- 書き出しはコールドストレージの履歴からデータベースを再構成します。**直近の書き込みは、コールドストレージに届く前だと含まれないことがあります。** 内部テーブルは含まれ、メモリ上の状態は含まれません。
- ログの再生が途中で終わった場合は、最後に読めたコミット済みの状態でファイルを作り、警告と `incomplete: true` を返します。スクリプトでは、ファイルができたかどうかではなく `incomplete` の値を確認します。`incomplete: false` でも、直近の書き込みがすべて入る保証はありません。
- 必要な権限は、そのオブジェクトを実装する Worker への `Editor` 以上です。書き出しはアカウントの監査ログに記録されます。
- 同時に実行できる書き出しは2件まで、60秒間に開始できるのは10件までです。超えると `Retry-After` 付きの HTTP 429 が返ります。

## 業務インパクト（一般企業向け）

本番データを手元に持ち出せる機能なので、運用ルールが先に必要です。書き出したファイルは元データと同じ機密度で扱う必要があり、保存場所、持ち出せる担当者、削除のタイミングを決めておきます。`Editor` 権限は広く配っていると書き出せる人も広がるため、付与範囲を見直す契機になります。操作は監査ログに残るので、調査のたびにチケット番号と対応づけると後から追えます。

また、書き出しは直近の書き込みを含まない場合があるため、障害調査の結論に使うときは、その前提を記録に書き添えます。

## 副業・個人活用視点

Durable Objects を使った小さなサービスを運用している個人開発者や受託案件では、「特定のユーザーだけ壊れる」種類の不具合を、デバッグ用ルートを作らずに調べられます。過去30日の時点指定は、デプロイ前後の状態を比べるときに使えます。ただし、顧客のデータを含むファイルを手元に置くことになるため、受託先との契約でデータの持ち出しが許されているかを先に確かめます。
