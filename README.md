# TRPGハンドアウト生成機 V2

TRPG（主にサイコロフィクション）向けのハンドアウト画像を入力した文字から生成して、Udonarium向けにエクスポートできる個人作製のアプリです。

ブラウザで完結しており、サーバに静的ファイルを配置するだけで動きます。

## 技術構成

- Svelte 5
- TypeScript
- Vite
- JSZip
- Cloudflare Workers Static Assets

## 開発

```bash
npm ci
npm run dev
```

## 型チェック・ビルド

```bash
npm run check
npm run build
```

## デプロイ

```bash
npx wrangler deploy
```

## その他

- AI一部利用
  - コーディングは人間が行なっていますが、技術的相談、ソースレビュー、テストなどにChatGPTを用いています。