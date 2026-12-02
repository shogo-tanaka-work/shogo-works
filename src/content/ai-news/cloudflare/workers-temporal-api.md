---
title: "Cloudflare Workers が Temporal API に対応 — 日付ライブラリなしでタイムゾーン計算ができる。互換性日付 2026-12-01 以降は既定で有効"
tool: "cloudflare"
toolLabel: "Cloudflare"
date: 2026-12-01
sourceUrl: "https://developers.cloudflare.com/changelog/post/2026-12-01-temporal-api/"
summary: "Cloudflare が 2026-12-01 の changelog で、Workers が日時の新しい JavaScript 標準である Temporal API に対応したと発表した。タイムゾーン間の変換、暦に正しい日付計算、日付だけ・時刻だけの扱いを、Moment.js・Luxon・date-fns といったライブラリを同梱せずに書ける。互換性日付が 2026-12-01 以降の Worker では自動的に有効になり、それより前の日付を使っている Worker は temporal 互換性フラグを追加すれば使える。"
description: "Workers で Temporal API が使えるようになった。互換性日付 2026-12-01 以降で既定有効、それ以前は temporal フラグで有効化する。"
impact: "日時処理のために同梱していた日付ライブラリを外せる可能性がある。既存 Worker は互換性日付を据え置く限り挙動が変わらず、使う場合だけフラグを足せばよい。"
tags: ["cloudflare", "workers", "temporal", "javascript", "互換性日付"]
status: "candidate"
relatedKnowledge: []
draft: false
---

## 要約

Cloudflare が 2026-12-01 の changelog で、**Workers が Temporal API に対応した**と発表しました。Temporal は日付と時刻を扱うための新しい JavaScript 標準で、従来の `Date` オブジェクトが苦手としていたタイムゾーン変換や、暦に沿った日付計算を扱えます。

公式は、**Moment.js・Luxon・date-fns のような日付ライブラリを同梱しなくても**、タイムゾーン間の変換、暦として正しい日付計算、日付だけ・時刻だけ（Plain Date / Plain Time）の扱いができると説明しています。

有効化の条件は互換性日付で決まります。**互換性日付が `2026-12-01` 以降の Worker では Temporal が有効になります。** それより前の互換性日付の Worker は、設定に `temporal` 互換性フラグを追加すると使えます。公式の例は `wrangler.jsonc` の `compatibility_flags` に `"temporal"` を入れる形です。

公式のコード例は、ニューヨーク時間 9:30 に始まる会議を、リクエストから Cloudflare が判定した訪問者のタイムゾーン（`request.cf.timezone`）に直して表示するものです。`Temporal.ZonedDateTime.from()` で作った日時に `withTimeZone()` を呼び、`toPlainTime()` と `toPlainDate()` で取り出しています。

## 何が変わったか

- Workers で **Temporal API がグローバルに使える**ようになった
- 日付ライブラリを同梱せずに、タイムゾーン変換・暦に正しい日付計算・日付のみ／時刻のみの扱いができる
- **互換性日付 `2026-12-01` 以降は自動で有効**
- それ以前の互換性日付では **`temporal` 互換性フラグ**で有効化する
- 公式の案内は MDN の Temporal ドキュメントへ（API の詳細は changelog に書かれていない）
- 性能面やバンドルサイズの差は、changelog に記載がない

## 業務インパクト（一般企業向け）

**影響が出るのは、Workers で日時を扱う処理を持っている組織です。** 予約、締め切り、営業時間の判定、拠点ごとの表示時刻といった処理が典型です。これらは夏時間や月末の扱いで不具合が出やすい領域で、標準 API が実行環境側で用意されること自体が品質面の前進です。

**既存の Worker が突然変わることはありません。** 有効化は互換性日付に紐づいているため、互換性日付を据え置いている限り挙動は従来どおりです。Temporal を使いたい Worker にだけ `temporal` フラグを足す、という段階的な導入ができます。

**判断が必要なのは、互換性日付を更新するタイミングです。** `2026-12-01` 以降へ上げれば Temporal が有効になりますが、互換性日付の更新は他の挙動変更も取り込みます。Temporal だけが目的なら、日付は動かさずフラグを足す方が影響範囲を限定できます。

**日付ライブラリの置き換えは、急ぐ必要はありません。** 既存コードの書き換えにはテストが要ります。changelog にはバンドルサイズや性能の比較が載っていないため、削減効果は自分の Worker で測って判断してください。新規に書く処理から Temporal を使う、が現実的な始め方です。

## 副業・個人活用視点

**Workers で小さなアプリや受託案件を作っている場合、日付ライブラリを1つ減らせるのは素直な利点です。** 依存が減れば更新追従の手間も減ります。クライアントに納品するコードの保守コストを下げる材料になります。

**海外の利用者向けに時刻を出すサービスでは、題材として使いやすい機能です。** 公式例のように、訪問者のタイムゾーンへ変換して表示する処理が数行で書けます。会議・イベント・ウェビナーの案内ページなど、時刻を扱う小さなツールを試作するときに向いています。

**学習用途としては、Temporal 自体を知っておく価値があります。** 新しい JavaScript 標準なので、Workers 以外の環境でも今後触れる機会が増えるはずです。Workers なら `wrangler` の設定を1行足すだけで試せます。
