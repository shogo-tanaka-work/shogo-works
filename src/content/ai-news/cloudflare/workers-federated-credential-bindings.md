---
title: "Workers が federated credential bindings に対応（ベータ） — AWS・Google Cloud・Anthropic・OpenAI を、API キーもトークンもコードに見せずに呼べる"
tool: "cloudflare"
toolLabel: "Cloudflare"
date: 2026-12-16
sourceUrl: "https://developers.cloudflare.com/changelog/post/2026-12-16-federated-credential-bindings/"
summary: "Cloudflare Workers に federated_credentials バインディングがベータで追加された。AWS、Google Cloud、Anthropic、OpenAI への送信リクエストを、長期 API キーを保存せず、OIDC の JWT も交換後の短期トークンも Worker のコードに触れさせないまま認証できる。Worker は env のバインディングに fetch() を呼ぶだけで、署名・交換・キャッシュ・ホスト許可リストの適用は Cloudflare 側が行う。ログの書き間違い、SSRF、侵害された依存パッケージからの認証情報流出という経路を構造的に塞ぐ設計で、LLM API を Worker から呼ぶ構成の標準的な安全策になりうる。"
description: "Workers の federated_credentials バインディングの仕組み、設定、運用上の論点を整理する。"
impact: "Worker から LLM API やクラウド API を呼ぶ構成で、API キーの保管・ローテーション・流出対策の負担を減らせる。ただしベータで、プロバイダー側の信頼設定が前提になる。"
tags: ["cloudflare", "workers", "oidc", "セキュリティ", "anthropic", "openai"]
status: "candidate"
relatedKnowledge: []
draft: false
---

## 要約

Cloudflare が 2026-12-16 の changelog で、**Workers の `federated_credentials` バインディングをベータとして公開**しました。AWS、Google Cloud、Anthropic、OpenAI への送信リクエストを、**長期の API キーを保存せずに認証できます**。さらに特徴的なのは、OIDC の JWT も、交換して得た短期トークンも、**Worker のコードからは見えない**ことです。

従来の OIDC による workload identity は、静的な秘密情報をなくせる点で有効でした。ただ、JWT や一時的なクラウド認証情報は Worker のメモリ上に載ります。ログの書き間違い、SSRF の脆弱性、侵害された依存パッケージのどれかがあれば、そこから持ち出される恐れが残っていました。

今回の仕組みは、Workers が持つ「ケイパビリティ・バインディング」のモデルを外部 ID 連携に適用したものです。Worker が受け取るのはトークン文字列ではなく、`env` 上の `fetch()` を持つバインディングです。呼び出すと、Cloudflare が管理する鍵で OIDC JWT に署名し、プロバイダーと交換して一時認証情報を得て、Worker の外側の隔離されたメモリにだけキャッシュし、リクエストを送ります。送信先ホストは許可リストで制限され、AWS STS や Google Cloud IAM Credentials のような認証情報を発行するエンドポイントへの呼び出しはブロックされます。

もう1つの設計上のポイントは、別に用意された `oidc_tokens` バインディング（`getToken()` で JWT を取得できる）との切り分けです。両者は OIDC の発行者 URL が異なります。クラウド側のロールが `federated` の発行者だけを信頼する設定にすれば、**Worker のデプロイ権限を持つ人でも、`oidc_tokens` を追加してトークンを取り出すことはできません**。

## 何が変わったか

- `federated_credentials` バインディングがベータで利用可能。対応プロバイダーは AWS、Google Cloud、Anthropic、OpenAI
- 他の OIDC 対応プロバイダー向けには別バインディング `oidc_tokens`（`getToken()`）がある
- Worker から `env.<BINDING>.fetch()` を呼ぶと、署名・交換・キャッシュ・送信を Cloudflare が代行する
- 認証情報の発行エンドポイント（AWS STS、Google Cloud IAM Credentials など）への呼び出しはブロックされる
- 設定は `cloudflare.config.ts` か Wrangler の `federated_credentials`。互換日付は 2026-12-16 を指定
- Anthropic / OpenAI の SDK には、ダミーのキーとバインディング経由のカスタム `fetch` を渡して使える
- AWS には SDK v3 を、Google Cloud には直接 `fetch()` で呼ぶ例が公式に示されている
- ベータ段階。一般提供の時期は発表されていない

## 業務インパクト（一般企業向け）

**AI を使った社内ツールを Cloudflare Workers で作っている組織には、秘密情報管理の負担を下げる選択肢が増えました。** LLM の API キーは、環境変数やシークレットに置いても、ローテーションの手間と流出時の影響が残ります。この仕組みなら、コード側に持たせる秘密情報がなくなり、棚卸しの対象も減ります。

**一方で、導入には提供元側の設定が必要です。** AWS のロール、Google Cloud の Workload Identity、Anthropic のフェデレーションルール、OpenAI のサービスアカウントなど、**プロバイダー側で Cloudflare の発行者を信頼させる作業**が前提になります。社内でクラウド管理者と Worker の開発者が別の部署なら、設定の依頼経路を先に決めておいてください。

**監査・統制の観点では、「誰がトークンを取り出せるか」が構造的に絞られる点が評価できます。** デプロイ権限を持つ開発者でも `federated` の発行者で認証された資格情報は抜けません。ただし、これは信頼設定を `federated` 発行者だけに限定した場合の話です。`oidc_tokens` の発行者も信頼してしまえば、この保護は効きません。**クラウド側のロールの信頼ポリシーを、監査項目に入れる**ことを勧めます。

**ベータであることにも注意が必要です。** 本番の重要系統で使う前に、障害時の挙動、レート制限、ログの出方を検証してください。公式の changelog だけでは、料金や上限、エラー時の詳細が確認できません。

## 副業・個人活用視点

**Workers で AI 機能を組み込んだ受託開発をしているなら、提案の材料になります。** 「クライアントの API キーをコードにもシークレットにも置かない構成にできます」という説明は、情シスの承認を得やすくします。特に Anthropic や OpenAI のキーを預かる案件では、納品後の責任範囲を小さくする効果があります。

**個人のプロジェクトでも、キーの管理が楽になります。** 自作のボットや小さな API を Workers に置いている場合、キーの漏えいやローテーションを気にせず済みます。ただし提供元側の設定（Anthropic のフェデレーションルール、OpenAI のサービスアカウント）は自分で用意する必要があり、アカウントの種類によって使えない可能性があります。**まず自分のアカウントで対応状況を確認してください。**

**教材や記事の題材としても使えます。** 「秘密情報を持たない」という設計は、ハーネスエンジニアリングのガードレール層で、実装例として説明しやすい題材です。`getToken()` を使う従来型と、`fetch()` だけを渡す今回の型を並べて比較すると、権限設計の考え方が伝わります。

**まだ試験的な機能です。** 本番に載せる前に小さな Worker で挙動を確認し、問題があれば従来のシークレット方式に戻せる状態にしておくのが安全です。
