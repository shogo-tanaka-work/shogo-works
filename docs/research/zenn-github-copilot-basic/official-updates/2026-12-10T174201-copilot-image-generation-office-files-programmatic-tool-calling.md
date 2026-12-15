---
date: 2026-12-10
title: "画像生成が GA（AI クレジット消費）/ Office ファイル編集が公開プレビュー / programmatic tool calling / Issue artifacts GA / Desktop 4.0 / code review の重大度フィルタ"
service: "GitHub Copilot"
source: https://github.blog/changelog/2026-12-10-image-generation-in-copilot-ga
fetched_at: 2026-12-14T09:50:00+09:00
published_at: 2026-12-10T17:42:01Z
date_precision: timestamp
category: release
---

# 2026-12-10 Copilot の画像生成 GA ほか

## 公式内容の日本語要約

**画像生成が GA。** GPT Image 2.5 Flare で生成し、会話内でプレビューしてプロジェクトへ保存する。会話内で修正を依頼でき、「Made with AI」透かしを任意で付けられる。**セッションのモデルとは別に課金され、AI クレジットを消費する。** Pro / Pro+ / Business / Enterprise 対象。organization / enterprise のオーナーがアクセスを管理できる。

**GitHub Copilot app で Word / Excel / PowerPoint を扱えるようになった（公開プレビュー）。** OneDrive / SharePoint のファイルへリンクを渡すか新規作成を依頼すると、会話の横のキャンバスで開く。**Copilot ポリシーで制御され、プレビュー中は Individuals で既定有効・Business / Enterprise で既定無効。** キャンバス操作は利用者の Microsoft 365 アカウントを使い、ファイルアクセスは M365 の権限で強制される。新規ファイルは OneDrive へ保存される。直接の編集依頼には M365 Copilot ライセンスが必要。

**programmatic tool calling が公開プレビュー（既定オフ）。** ツール呼び出しごとにモデルへ戻る代わりに、モデルが短い JavaScript を書き `run_program` ツールで実行して、依存する呼び出しの連鎖・反復・大きな出力の絞り込みを1往復で済ませる。プログラムは Copilot ランタイム内の制限付き JS 環境で動き、ファイルシステム・ネットワーク・シェルへは Copilot の既存ツール経由以外で触れない。**プログラムとそこからのツール呼び出しは、通常の権限プロンプト・hooks・サンドボックス設定を従来どおり通る。** 有効化は CLI v1.0.123+ の `/settings programmaticToolCalling on`、app v1.7.0+ の Settings → Experimental、VS Code v1.150.0+ の `chat.copilot.programmaticToolCalling.enabled`、SDK v2.0.11+ の `tools.programmaticToolCalling.enabled`。

ほかに **Issue artifacts が GA**（全画面表示、Copilot app での HTML artifact 作成・編集、Slack スレッドからの issue 作成と自動添付。`gh issue artifact` でも操作可。Enterprise Server は 3.25、データレジデンシー付き Enterprise Cloud は2027年前半予定）、**GitHub Desktop 4.0**（アカウントごとのコミット identity。リポジトリに割り当てたアカウントの名前・メールで commit するようになり、従来の「仕事リポジトリに個人メールが入る」が解消。外部 Git アプリへの共有は既定オフの opt-in。加えて Copilot が変更を複数のコミットへ分割する Copilot-assisted commits）、**Copilot code review の重大度フィルタ**（リポジトリ設定で投稿する重大度を選べる）。

## 影響範囲

- 対象ユーザー: Copilot 利用者全般。Office 連携は M365 併用組織
- 対象プラン: 画像生成は Pro 以上。Office 連携は Business / Enterprise で既定無効
- API / UI / 管理者機能: Copilot ポリシー、AI クレジット、`gh issue artifact`

## 教材化メモ

- **画像生成の GA は「AI クレジットの消費先が増えた」話として読むのが実務的である。** セッションのモデル課金と別建てなので、クレジット枯渇の原因が追いにくくなる。組織側はアクセス管理の対象として最初に棚卸しする。
- **Office 連携は Business / Enterprise で既定無効になっている点が設計の答えである。** 実効権限が利用者の M365 権限に等しくなるため、GitHub 側のポリシーだけでは統制が閉じない。2つのテナントの権限が合流する構成であることを先に説明する必要がある。
- **programmatic tool calling は「モデルが書いたコードがツールを呼ぶ」構造である。** 権限プロンプトと hooks を通ると明記されている点が重要で、ここが抜けていればサンドボックスの外側に抜け道ができる。逆に、hooks を観測目的で書いている組織は、呼び出し回数が減ってログの粒度が変わることを想定する。
- **Desktop 4.0 のアカウント別コミット identity は、監査の観点では地味に大きい。** 「work リポジトリのコミットに個人メールが入っていた」履歴は後から直せない。

## 原文確認

- 公式見出し: Image generation in GitHub Copilot is generally available / Work with Word, Excel and PowerPoint files in the GitHub Copilot app / Programmatic tool calling in GitHub Copilot / Issue artifacts are now generally available / GitHub Desktop 4.0: Copilot-assisted and per-account commits / Severity filters for GitHub Copilot code review
- 公式URL: https://github.blog/changelog/2026-12-10-image-generation-in-copilot-ga
