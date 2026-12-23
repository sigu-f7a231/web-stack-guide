# Web をつくる道具帖

Web サイトを作るときの言語・ライブラリ・フレームワークの選び方をまとめた案内サイトです。
TypeScript（React）と Tailwind CSS で作っています。

**公開サイト：** https://sigu-f7a231.github.io/web-stack-guide/

- 組み合わせの地図：言語 → フレームワーク → 作れるサイト を枝分かれの図と一覧表で表示
- 言語 13 種、ライブラリ 110 個のおすすめ度
- 54 種類のサイト別のおすすめ技術スタック

## 手元で動かす

```bash
npm install
npm run dev
```

## 公開

`main` ブランチに push すると、GitHub Actions がビルドして GitHub Pages に公開します。

## データを直す

- `src/data/combos.ts` … 組み合わせの地図と一覧表
- `src/data/languages.ts` … 言語
- `src/data/libraries.ts` … ライブラリ
- `src/data/siteTypes.ts` … サイト別の組み合わせ
