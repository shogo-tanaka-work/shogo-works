---
date: 2026-12-16
title: "Cursor は Grok Build へ統合済み。changelog の正本が grok.com へ移り、Desktop 3.35 が出た"
service: "Cursor / Grok Build"
source: https://grok.com/product/build/changelog
fetched_at: 2026-12-21T10:40:00+09:00
published_at: 2026-12-16
date_precision: date-only
category: release
---

# Cursor = Grok Build。ソースの所在が変わった

## 公式内容の日本語要約

**巡回上の最重要点**: `cursor.com/changelog` の最新エントリは 2026-12-07 の「Multiplayer Agents Everywhere you Work」で止まっている。公式ニュース「Cursor is now Grok Build」（2026-11-30、grok.com/news）のとおり製品は Grok Build ブランドへ統合され、**バージョン単位の changelog は `https://grok.com/product/build/changelog`（横断の release notes は `https://grok.com/product/changelog`）へ移った**。`cursor.com/changelog` 側は機能紹介ポストだけが残る構造になっている。`status.cursor.com` は `https://status.x.ai/` へ 301 する。

**Grok Build Desktop 3.35（12-16）** の主な追加: Markdown Preview 内での直接編集（front matter をプロパティ表として表示）、Markdown ファイルでの数式描画、チャットの任意のブロック（コードブロック・図・表）への返信、メディアビューアの拡張、公開済みアプリの URL 変更、ローカルワークスペースへのフォルダ追加・削除、ポート転送時の挙動選択、GitLab のマージリクエスト参照（`!`）、Bitbucket Cloud PR のフォロー、`Settings > Plan & Usage` の追加利用スイッチと月次上限、macOS の新アイコン。

**3.35 の Fixed 節には権限まわりの修正がまとまっている**: プロジェクトの Git 設定がエージェントの書き込み先や隠しコマンドの実行範囲を広げられなくなった、プラグインが listing に出ていないフックや MCP サーバーを実行できなくなった、リポジトリの MCP 設定が未承認のコマンドを起動できなくなった、**シェルの deny list が Auto-review の許可より優先されるようになった**。あわせて、信頼した証明書が組み込みブラウザのそのサイトだけに適用されるようになり、ignore ルールがリネーム後と既に開いているファイルにも効くようになった。

そのほか窓内に **Grok Build for Android 0.4.0 beta（12-16）** がある。

## 影響範囲

- 対象ユーザー: Cursor / Grok Build Desktop の利用者、チーム・Enterprise 管理者
- 対象プラン: 全プラン（Teams / Enterprise 限定項目を含む）
- API / UI / 管理者機能: Git 設定、プラグイン、MCP、シェル deny list

## 教材化メモ

- **`source-catalog.md` の Cursor 欄（主ソース `https://cursor.com/changelog`、補助 `https://status.cursor.com/`）は実態と合わなくなっている。** 主ソースを `grok.com/product/build/changelog` へ、status を到達可能な公式ページへ差し替える提案を週次サマリーに残す。
- 3.35 の「deny list が Auto-review の許可より優先」は、ガードレールの優先順位を明文化した例。同じ週の Claude Code / Codex の動きと並べられる。

## 原文確認

- 公式URL: https://grok.com/product/build/changelog
- 公式URL: https://grok.com/news（「Cursor is now Grok Build」2026-11-30）
- 原文全文は公式ページで確認してください。
