<p align="center">
  <picture>
    <source media="(prefers-color-scheme: dark)" srcset="https://cdn.jsdelivr.net/gh/kwy404/monsoon@main/assets/mascot-dark.svg">
    <img src="https://cdn.jsdelivr.net/gh/kwy404/monsoon@main/assets/mascot.svg" width="150" alt="Monsoon のマスコット Mo: レインコートを着て傘をさしたレッサーパンダ">
  </picture>
</p>

<h1 align="center">Monsoon</h1>

<p align="center">スタイルシート 1 枚のユーティリティファースト CSS。1 色からのテーマと自動ダークモード付き。</p>

<p align="center">
  <a href="https://www.npmjs.com/package/monsooncss"><img src="https://img.shields.io/npm/v/monsooncss?color=3b5bdb&label=npm" alt="npm のバージョン"></a>
  <a href="https://github.com/kwy404/monsoon/actions/workflows/ci.yml"><img src="https://github.com/kwy404/monsoon/actions/workflows/ci.yml/badge.svg" alt="CI の状態"></a>
  <a href="https://github.com/kwy404/monsoon/blob/main/LICENSE"><img src="https://img.shields.io/npm/l/monsooncss?color=3b5bdb" alt="MIT ライセンス"></a>
</p>

<p align="center">
  <a href="https://kwy404.github.io/monsoon/ja/">ドキュメント</a> &middot;
  <a href="https://kwy404.github.io/monsoon/components.html">コンポーネント</a> &middot;
  <a href="https://kwy404.github.io/monsoon/playground.html">プレイグラウンド</a> &middot;
  <a href="https://kwy404.github.io/monsoon/builder.html">ページビルダー</a>
</p>

<p align="center">
  <a href="https://github.com/kwy404/monsoon/blob/main/README.md">English</a> &middot;
  <a href="https://github.com/kwy404/monsoon/blob/main/i18n/README.pt-BR.md">Português</a> &middot;
  <a href="https://github.com/kwy404/monsoon/blob/main/i18n/README.es.md">Español</a> &middot;
  日本語
</p>

Monsoon は、すべてのユーティリティクラスとコンポーネントが書き済みの CSS ファイルです。読み込んで、`px-4`、`md:grid-cols-3`、`btn btn-primary` のようなクラスを HTML に書き、再読み込みするだけ。コンパイラも設定ファイルもありません。`--seed` の 1 色からテーマ全体ができ、ダークモードは OS の設定に自動で従います。

## クイックスタート

次の内容を `index.html` として保存し、ブラウザで開きます。

```html
<!doctype html>
<html lang="ja">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <link rel="stylesheet" href="https://cdn.jsdelivr.net/npm/monsooncss@0.2.1/dist/monsoon.min.css">
</head>
<body class="bg-background text-foreground antialiased">
  <main class="mx-auto max-w-md p-8">
    <div class="card">
      <div class="card-body space-y-4">
        <h1 class="text-2xl font-bold">こんにちは、Monsoon</h1>
        <p class="text-muted-foreground">スタイルシート 1 枚。ビルドなし。</p>
        <button class="btn btn-primary">はじめる</button>
      </div>
    </div>
  </main>
</body>
</html>
```

上のようにバージョンを固定すれば、ファイルが知らないうちに変わることはありません。

## npm でインストール

```bash
npm install monsooncss
```

```js
import 'monsooncss';
```

バンドラーを使わない場合は、`node_modules/monsooncss/dist/monsoon.min.css` を公開フォルダーにコピーしてレイアウトから読み込みます。主なフレームワークごとのエントリーファイルは[インストールのページ](https://kwy404.github.io/monsoon/docs/installation-npm.html)にあります。

## 1 色からテーマ

```css
:root { --seed: #0d9488; }
```

Monsoon はシードから primary、secondary、accent、サーフェス、枠線、フォーカスリング、読みやすい文字色を、OKLCH の相対カラーでブラウザ内で導き出します。任意の要素に `style="--seed: teal"` を付ければ、その部分だけテーマを変えられます。テストでは多数のシードについて、ライトとダークの両方でトークンの組が 4.5:1 のコントラストを満たすか確認しています。

## ダークモード

ダークモードは `prefers-color-scheme` に従います。ルートや任意のセクションに `data-theme="dark"`、`class="dark"`、`class="light"` を付けると配色を固定でき、いちばん近いテーマ付きの祖先が優先されます。

## コンポーネント

ボタン、フォーム、カード、表、ダイアログ、メニュー、ナビゲーションなど 167 個のコンポーネントが同じスタイルシートに入っていて、ネイティブ HTML の上に作られています。ファイルのドロップ領域や画像の切り抜きのように CSS だけでは完結しない動きは、任意のスクリプトが担当します。

```html
<script src="https://cdn.jsdelivr.net/npm/monsooncss@0.2.1/dist/monsoon.js" defer></script>
```

このスクリプトは `w-[37px]` や `bg-[#0d9488]` のような任意の値も追加します。サイトのコンポーネントページには、どれもライブプレビューと HTML のコピーボタンがあります。

## CSS を小さくする

ファイル全体は brotli で約 88 kB です。使っているクラスだけを残すには次を実行します。

```bash
npx monsooncss purge "src/**/*.html" -o public/monsoon.css
```

実行時に組み立てるクラス名は `--safelist a,b,c` で指定します。ファイル内で見つかった任意の値のクラスも同時にコンパイルされます。

## 対応ブラウザ

最新の Chrome、Edge、Firefox、Safari。シードによるテーマには relative color syntax が必要です (Chrome と Edge 119、Firefox 128、Safari 18)。古いブラウザではデフォルトのシードから作った固定のトークンが使われます。

## 衝突しうるクラス名

コンポーネントのクラスには `hero`、`btn`、`chip`、`ring`、`radio`、`menu`、`dropdown`、`prose` のような短い名前を使っています。ページに同じ名前の独自クラスがあると、そこにも Monsoon のスタイルが当たります。自分のクラス名を変える (`app-` のような接頭辞で十分です) か、使うクラスだけ残すようにスタイルシートを purge してください。0.2.1 から `sheet` は `<dialog>` 要素とポップオーバーだけにスタイルを当てるので、普通の `<div class="sheet">` が隠れることはなくなりました。今の名前を残したまま接頭辞付きの別名を追加する計画です。詳しくは [CHANGELOG](../CHANGELOG.md) を見てください。

## 含まれないもの

- ビルド済みクラスでの `dark:hover:` のようなバリアントの重ね掛け (任意の値のクラスなら重ね掛けできます)。
- important 修飾子。
- `bg-emerald-500/50` のようなパレットの色に対する不透明度の修飾子。

## ウェブサイト

[ドキュメントサイト](https://kwy404.github.io/monsoon/ja/)は英語で、トップページはポルトガル語、スペイン語、日本語でも読めます。Monsoon、Voodoo.js、glyphfox で作られていて、`node docs/_build/build.mjs` で生成します。

## kwy404 のほかのプロジェクト

[graphemely](https://kwy404.github.io/graphemely/)、[edgegoat](https://kwy404.github.io/edgegoat/)、[vueleap](https://kwy404.github.io/vueleap/)、[numberparrot](https://kwy404.github.io/numberparrot/)、[breakhound](https://kwy404.github.io/breakhound/)、[Voodoo.js](https://kwy404.github.io/Voodoo.js/) (サイトのインタラクティブな部分に使用)、[cookieowl](https://kwy404.github.io/cookieowl/)、[installkite](https://kwy404.github.io/installkite/)、[a11ymedic](https://kwy404.github.io/a11ymedic/)、[fontsketch](https://kwy404.github.io/fontsketch/)、[kastor](https://kwy404.github.io/kastor/)。

## コントリビュート

Issue と pull request を歓迎します。ジェネレーターの説明は [CONTRIBUTING.md](../CONTRIBUTING.md)、コンポーネントの規約は [src/components/CONVENTIONS.md](../src/components/CONVENTIONS.md) にあります。変更点は [CHANGELOG](../CHANGELOG.md) にまとめています。

## ライセンス

[MIT](../LICENSE)。作者 Alexandre Kohler ([GitHub](https://github.com/kwy404)、[LinkedIn](https://www.linkedin.com/in/alexandre-silva-173687256/))。
