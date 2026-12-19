---
title: "Claude Code の自己ホスト Agent Proxy がベータ公開 — 社内 API の認証情報をセッションに渡さず、プロキシが注入する"
tool: "claude"
toolLabel: "Claude"
date: 2026-12-18
sourceUrl: "https://claude.com/changelog/proxy-for-self-hosted-claude-code"
summary: "Anthropic は 2026-12-18、自己ホストランナー上の Claude Code セッションが、社内 API やツールの認証情報を持たずに利用できる「自己ホスト Agent Proxy」をベータで公開した。Linux 用のプロキシを自社ネットワーク内に置き、セッションのリクエストごとに Anthropic のサーバーへ確認し、許可されたリクエストにだけ組織が保存した認証情報を付けて転送する。対象は自己ホストランナーで Claude Code を使う Team / Enterprise 組織で、Claude Tag の設定が前提。HIPAA・CMEK・FERPA など制限付きコンプライアンス設定の組織では使えない。プロキシは自社ネットワーク内で動くが、Cookie や API キーを含み得るリクエストの詳細など一部のセッションデータは Anthropic に送られる。"
description: "自己ホスト Agent Proxy の仕組み、対象、制限事項と導入時の確認点を整理する。"
impact: "エージェントに認証情報を直接持たせない運用を実現できる一方、一部データが Anthropic に送られる点と、ランナーの外向き通信をプロキシに限定する設計が必須となる。"
tags: ["claude", "claude-code", "self-hosted", "agent-proxy", "security", "enterprise"]
status: "candidate"
relatedKnowledge: []
draft: false
---

## 要約

Anthropic は 2026-12-18、**自己ホスト Agent Proxy**をベータで公開しました。自社ネットワーク内の自己ホストランナーで動く Claude Code セッションが、**社内 API やツールの認証情報を直接持たずに**それらを使えるようにする仕組みです。

プロキシ（Linux 用プログラム）は、自己ホストの Claude Code セッションと、呼び出し先サービスの間に置きます。セッションのリクエストごとに **Anthropic のサーバーへ確認**を送り、許可された場合にだけ、**組織が保存した認証情報をプロキシが付与して転送**します。

## 何が変わったか

- **認証情報の置き場所が変わる**: セッションは認証情報を持たず、プロキシが宛先ホストごとに付与します。認証情報の供給元は、プロキシの秘密情報ファイル（YAML）、プロキシ自身のクラウド ID（AWS / Google Cloud）、組織設定（Claude Tag のバンドル）の3種類です。
- **許可の単位は「バンドル」**: Claude Tag で作る、コネクタや許可ドメインなどのアクセスのまとまりです。バンドルが許可していないホストへのリクエストは拒否されます（HTTPS の git clone も、Anthropic 管理の git を使わない限り対象）。
- **対象**: 自己ホストランナーで Claude Code を使う **Team / Enterprise** 組織（ベータ）。**Claude Tag の設定が前提**です。
- **使えない組織**: HIPAA、CMEK、FERPA など制限付きコンプライアンス設定の組織。ZDR・BAA・CMEK の契約は自己ホスト Agent Proxy をカバーしません。
- **技術的な制限**（公式ドキュメント）: git over SSH と GitHub の GraphQL API は動かない。gRPC クライアントと、Anthropic API 以外への WebSocket は失敗する。独自の信頼ストアを持つツールには、プロキシの CA の追加が必要。

## 業務インパクト（一般企業向け）

**エージェントに本番の鍵を持たせない、という方針を実装しやすくなります。** セッションが乗っ取られたりプロンプトインジェクションを受けたりしても、**漏れる対象が「鍵そのもの」から「プロキシ経由で許可された操作」へ狭まります**。社内 API、チケット管理、データベースへの REST 窓口などを、バンドル単位で最小権限にできます。

ただし、**導入すれば安全になるわけではありません**。公式が明記している注意点は次のとおりです。

1. **ランナーの外向き通信を、プロキシだけに絞るネットワーク規則が必須。** 規則がないと、セッションは他のホストへ直接接続できます。
2. **一部データが Anthropic に送られる。** プロキシは自社ネットワーク内で動きますが、Cookie や API キーを含み得るリクエストの詳細、セッションの記録（transcript）などが Anthropic に届きます。**データ分類ポリシーとの整合を、導入前に法務・セキュリティ部門と確認してください。**
3. **許可したホストへは何でも送れる。** セッションが読んだコードや API 応答を、バンドルで許可した任意のホストへ送信できます。許可するホスト・メソッド・パスを必要最小限にしてください。
4. **既存ランナーの入れ替えが必要。** 稼働中のランナーは、鍵の発行前とネットワーク規則への切り替え時に、計2回入れ替える想定が必要で、**その間のセッションの未 push の作業は失われる可能性**があります。
5. **保存する認証情報は、権限を絞った短命のものに。** GitHub では管理者権限のないトークンを使います。

## 副業・個人活用視点

**この機能は Team / Enterprise の自己ホスト運用向けで、個人の利用者が直接使う機会は限られます。** ただし、考え方は個人開発にも転用できます。**AI エージェントに渡す鍵は、必要最小限の権限・短い有効期限にする**、**エージェントが送信できる宛先を絞る**という設計です。

**受託で企業の自己ホスト環境の導入支援をする場合**は、このプロキシの前提（Claude Tag、ネットワーク規則、ランナー入れ替え）を整理した導入チェックリストが、提案資料として価値を持ちます。

## 関連リンク

- Claude changelog（The self-hosted Agent Proxy for Claude Code is now available in beta）: https://claude.com/changelog/proxy-for-self-hosted-claude-code
- Claude Code ドキュメント（Self-hosted Agent Proxy）: https://code.claude.com/docs/en/self-hosted-agent-proxy
