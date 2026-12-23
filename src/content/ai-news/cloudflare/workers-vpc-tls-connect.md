---
title: "Workers VPC の connect() が TLS に対応。Redis や SMTP 465 に暗号化したまま接続"
tool: "cloudflare"
toolLabel: "Cloudflare"
date: 2026-12-22
sourceUrl: "https://developers.cloudflare.com/changelog/post/2026-12-22-tls-connect/"
summary: "Workers VPC 経由の connect() で TLS 接続ができるようになった。これまでは平文 TCP のみで、Redis、Valkey、MQTT ブローカー、ポート465の SMTP のように TLS を要求するサービスには接続できないか、暗号化なしで動いていた。TCP VPC Service にも connect() が使える。"
description: "Workers VPC の connect() の TLS 対応と、VPC Network / VPC Service での違いを整理する。"
impact: "社内ネットワークの TLS 必須サービスへ、Worker から暗号化したまま直接つなげる。接続できないために Hyperdrive や中継層を挟んでいた構成を見直せる。"
tags: ["cloudflare", "workers-vpc", "tls", "workers", "connect"]
status: "candidate"
relatedKnowledge: []
draft: false
---

## 要約

Cloudflare が、**Workers VPC 経由の `connect()` で TLS を使えるようにしました**。以前は VPC Networks 越しの `connect()` が平文の TCP だけで、Redis、Valkey、MQTT ブローカー、ポート465の SMTP のように TLS を必須とするサービスは、接続を拒否するか、暗号化なしで動いていました。

あわせて、`connect()` が **TCP VPC Services** でも使えるようになりました。カタログ化した TCP サービスに Worker をバインドし、アドレスを直書きせず、Hyperdrive も介さずにソケットを開けます。

## 何が変わったか

- `connect()` の引数に `secureTransport: "on"` を渡すと TLS で接続します。VPC Network のバインディングでは宛先のアドレスで、TCP VPC Service のバインディングではサービスの設定で宛先が決まります。
- `socket.opened` は、宛先との TLS ハンドシェイクが成功してから解決します。ハンドシェイク完了までは書き込んだデータを保留します。失敗すると `socket.opened` が reject され、**平文にフォールバックすることはありません**。
- VPC Services は、そのサービスの TLS 設定を使います。自前の CA が発行した証明書の検証や、mTLS のクライアント証明書の提示ができます。
- VPC Networks は、`connect()` に渡したホスト名に対して、公的に信頼された CA で証明書を検証します。
- 互換性フラグは不要です。日和見的な TLS（`secureTransport: "starttls"`）には対応していません。

## 業務インパクト（一般企業向け）

社内の Redis やメッセージブローカーが TLS 必須になっている組織では、Worker から直接つなぐ構成を検討できます。フォールバックしない設計なので、「暗号化したつもりで平文になっていた」事故を防ぎやすくなります。

自前の CA や mTLS を使っている環境では、VPC Services 側に証明書の設定を持たせることになります。証明書の更新責任者と期限の管理を、接続先のサービスごとに決めておきます。STARTTLS 方式のサービスは対象外なので、接続先の方式を先に確認します。

## 副業・個人活用視点

自宅や VPS に置いた Redis、Valkey、MQTT に Worker からつなぐ個人プロジェクトで、暗号化を保ったまま使えます。SMTP の465番ポートに接続して、メール送信を自前のサーバー経由にする構成も試せます。まずは VPC Network 側で公的 CA の証明書を持つサービスから始めると、設定が少なく済みます。
