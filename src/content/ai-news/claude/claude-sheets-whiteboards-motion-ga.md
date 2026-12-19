---
title: "Claude Sheets・Whiteboards・Motion が一般提供に — Enterprise は 2027-01-06 に既定オン、管理者は先に方針を決められる"
tool: "claude"
toolLabel: "Claude"
date: 2026-12-17
sourceUrl: "https://support.claude.com/en/articles/12138966-release-notes"
summary: "Anthropic が 2026-12-17 のリリースノートで、Claude Sheets（共同編集できるスプレッドシート）、Claude Whiteboards（Claude と一緒に使う共有ボード）、Claude Motion（アニメーション生成、Team / Enterprise 限定）の一般提供開始を告知した。Sheets と Whiteboards は Free を含む全プランが対象で、展開は順次。Team プランは既定オン、Enterprise プランは 2027-01-06 に既定オンになる。管理者は 2026-12-18 から「Keep disabled」を選んで無効のままにできる。CMEK や組織全体のゼロデータ保持（ZDR）を使う組織では既定オフで、HIPAA 対応構成では Sheets と Whiteboards は使えない。"
description: "Claude の Artifacts テンプレート Sheets・Whiteboards・Motion が GA。Enterprise の既定オン日（2027-01-06）と管理者設定の要点を整理する。"
impact: "Enterprise 管理者は 2027-01-06 までに、Sheets・Whiteboards・Motion を有効にするか無効のままにするかを決める必要がある。決めずにいると既定でオンになる。"
tags: ["claude", "artifacts", "sheets", "whiteboards", "motion", "admin", "enterprise"]
status: "candidate"
relatedKnowledge: []
draft: false
---

## 要約

Anthropic は 2026-12-17 の Claude リリースノートで、**Claude Sheets、Claude Whiteboards、Claude Motion の3つが一般提供（GA）になった**と告知しました。いずれも Claude の「Artifacts」の中のテンプレートで、チャットで依頼すると成果物が Artifacts タブに保存され、チームで共同編集できます。2026-11-10 にベータとして出た Sheets と Whiteboards が、約5週間でベータを外れた形です。

- **Claude Sheets**: 「トラッカー、予算、財務モデルを作って」と頼むと、タブ・タブをまたぐ数式・書式・ドロップダウン・チェックボックス・グラフを備えたシートを Claude が作ります。人と Claude が同じセルを同時に編集できます。
- **Claude Whiteboards**: 話す、書く、描くで考えを出すと、Claude が図やフロー、グループにまとめる共有ボードです。固まった内容は Claude が文書やスライドに変換できます。
- **Claude Motion**: グラフ・文字・図形・画像をアニメーションにします。Claude がコードを書くため、単語や数字、タイミングを後から直せます。MP4 や GIF で書き出せ、**Team と Enterprise プランのみ**です。

同じ 12-17 のリリースノートには、Claude Data の「認定クエリ」と「ライブ共有」のベータ終了も載っています。本稿では、導入判断に直結する Sheets・Whiteboards・Motion に絞ります。

## 何が変わったか

- **提供範囲**: Sheets と Whiteboards は **Free を含む全プラン**。Web、デスクトップ、モバイルで使えます。順次展開のため、まだ見えないアカウントもあります。Free では Whiteboards の共有ができず、ボードは非公開です。
- **既定値（Team）**: Sheets・Whiteboards・Motion はいずれも Team プランで既定オンです。
- **既定値（Enterprise）**: **2027-01-06 に既定オン**になります。それまでに所有者が設定を保存していれば、その設定が優先されます。**2026-12-18 から、所有者は「Keep disabled」を選んで無効のまま維持できます**（組織設定 > Artifacts）。1月6日にはカスタムロールのうち Artifacts 権限を持つものにも付与されます。
- **既定でオンにならない組織**: CMEK（顧客管理の暗号鍵）または組織全体の ZDR を使う組織。HIPAA 対応構成の組織では Sheets と Whiteboards は使えません。Whiteboards は K-12 向け契約とハイブリッド展開の組織でも使えません。
- **Sheets の制限**: 1シートあたり最大 100 万の入力済みセル。マクロ、VBA、Power Query、DAX、印刷レイアウトは非対応で、PDF 書き出しもまだありません。Excel 形式（.xlsx）への書き出しは可能です。
- **Whiteboards の制限**: 1ボードあたり最大 3,000 アイテム、内容は約 3.5 MB まで。Claude Mobile には「Ask Claude」が出ないため、チャット側で依頼します。
- **Claude Code の ZDR 組織**: チャットと Cowork では使えますが、ZDR の対象外で、Claude Code では使えません。

## 業務インパクト（一般企業向け）

**最優先の論点は「2027-01-06 に何が自動でオンになるか」です。** Enterprise では、設定を保存していない組織で Sheets・Whiteboards・Motion が一斉に有効になります。社員が数日で使い始め、ボードやシートに社内データが入る可能性があります。**無効のままにする判断も有効にする判断も、1月6日より前に所有者が設定を保存する必要があります。** 何もしないことは「オンにする」と同じ結果になります。

判断の軸は次の3点です。

1. **データの置き場所**: シートやボードは Claude の中に保存され、共有すると同じ組織のメンバーが編集できます。外部ゲストを招けるかどうか（共有設定）を、有効化の前に確認してください。
2. **既存ツールとの重複**: Excel や Google スプレッドシート、Miro のような既存ツールが標準になっている部署では、置き場所が増えること自体が管理コストです。Sheets は公式が「ファイルを Excel や Google スプレッドシートに残す必要があるなら、そちらで Claude を使う」と使い分けを示しています。
3. **規制・契約上の制約**: CMEK、ZDR、HIPAA に該当する組織は、そもそも既定オンの対象外です。該当しない部署が混在する場合、カスタムロールで範囲を絞れます。

**Sheets を「Excel の代替」として評価しないでください。** マクロや Power Query が使えず、100 万セルが上限です。向くのはトラッカー、予算案、簡易モデルのように、人と Claude が一緒に作って更新する軽い表です。既存の基幹的なブックの置き換えには向きません。

**Motion は Team と Enterprise 限定で、書き出し先が MP4 / GIF です。** 説明資料やデモ動画の内製に使えますが、社外公開物に使う場合は、数値や文言の確認工程を人間側に残してください。

## 副業・個人活用視点

**Free プランから Sheets と Whiteboards を試せる点は、検証の入口として大きいです。** 案件の見積もりテンプレートやタスク管理表を Claude に作らせ、公式が書く「どこまで任せられるか」を自分の手で確かめられます。ただし Free ではボードの共有ができないため、クライアントと共同編集するデモには Team 以上が必要です。

**研修や支援の現場では、「導入前の設定確認」を支援メニューにできます。** 上の既定オン日と「Keep disabled」の存在を知らない管理者は多いはずです。**設定項目の棚卸し、有効化する部署の選定、カスタムロールの設計**は、小さく切り出して提案できます。

**Sheets の出力は数式がセルに残るため、検算しやすい点が実務向きです。** 生成された数値をそのまま信じず、数式の参照先を確認する運用にすると、AI が作った表のレビュー方法を教える教材にもなります。

## 関連リンク

- 公式 Release Notes: https://support.claude.com/en/articles/12138966-release-notes
- Claude Sheets の使い始めガイド: https://support.claude.com/en/articles/18324300-get-started-with-claude-sheets
- Claude Whiteboards の使い始めガイド: https://support.claude.com/en/articles/18324319-get-started-with-claude-whiteboards
- Artifacts 管理者ガイド（Team / Enterprise）: https://support.claude.com/en/articles/16994751-artifacts-admin-guide-for-team-and-enterprise-plans
