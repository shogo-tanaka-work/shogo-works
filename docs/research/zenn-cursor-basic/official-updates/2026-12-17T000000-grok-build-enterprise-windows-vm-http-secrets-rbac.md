---
date: 2026-12-17
title: "Grok Build の企業向け更新: Windows VM のクラウドエージェント、HTTP secrets、カスタム RBAC、Mac VM"
service: "Cursor / Grok Build"
source: https://grok.com/news/grok-build-enterprise-updates
fetched_at: 2026-12-21T10:40:00+09:00
published_at: 2026-12-17
date_precision: date-only
category: release
---

# Grok Build 企業向け更新（12-16 / 12-17）

## 公式内容の日本語要約

**12-16「Grok Build enterprise updates: Windows VMs, custom RBAC, and more」**。全有料プランで同日提供開始（Windows クラウドエージェントは beta）。

- **Cloud agents on Windows（beta）**: クラウドエージェントが Windows 仮想マシン上で動く。.NET Framework サービスや Windows デスクトップアプリをビルド・テストでき、computer use でマシン内の UI を検証できる。OS はエージェント実行時かクラウド環境定義で指定する。
- **Declarative environments**: 環境をコードとして定義する。
- **Incremental builds**: 環境ビルドをゼロからやり直さない。
- **Team base configuration**: チーム・組織共通のベース install スクリプトを1回だけ設定する。
- **HTTP secrets**: **エージェントが資格情報そのものを直接見ないようにする。**
- **Agentic settings**: 組織・チーム管理者がチャットからクラウドエージェントにチーム管理設定の参照・変更を依頼でき、適用前に承認カードが出る。
- **Project API**: チケット・CI・社内ツールから Projects をプログラム的に起動する。
- **Custom RBAC roles**: Enterprise 管理者が任意の権限セットでカスタムロールを定義し、Members ページから割り当てる。

**12-17「Grok Build adds Mac VMs and Android emulator support」**。macOS 上のクラウドエージェントで Xcode と iOS シミュレータを使い、Mac / iOS アプリをビルド・テストできる（beta、全ユーザー）。Cloud Agent VM の nested virtualization（early access、12-16）により Android エミュレータ・QEMU・Firecracker・WSL 2・Hyper-V をエージェント内で動かせる。

## 影響範囲

- 対象ユーザー: Grok Build を導入しているチーム・Enterprise の管理者
- 対象プラン: 全有料プラン（Windows は beta、Mac VM は beta）
- API / UI / 管理者機能: クラウド環境定義、Agents secret 相当（HTTP secrets）、RBAC、Project API

## 教材化メモ

- **HTTP secrets が「エージェントに資格情報を見せない」方向の実装**として今週いちばん重い。Claude Code のサンドボックス資格情報分離、Codex の hook 引数漏れ修正と同じ系列。
- 「Agentic settings（チャットから管理設定を変える）」は、承認カードを挟むとはいえ統制設定そのものをエージェントの操作対象にする動きで、権限設計の論点になる。

## 原文確認

- 公式URL: https://grok.com/news/grok-build-enterprise-updates
- 公式URL: https://grok.com/news（「Grok Build adds Mac VMs and Android emulator support」2026-12-17）
- 原文全文は公式ページで確認してください。
