# 🌐 Workers AI Translation App

Cloudflare Workers と Workers AI を使用したシンプルな翻訳アプリケーションです。

## ✨ 特徴

- 🤖 Workers AI の多言語翻訳モデル (`@cf/meta/m2m100-1.2b`) を使用
- ⚡ エッジで高速に動作
- 🎨 レスポンシブな UI デザイン
- 📝 文字数カウント機能
- 📋 ワンクリックコピー機能
- 🌍 10+ 言語対応

## 🚀 対応言語

- English (en)
- 日本語 (ja)
- 中文 (zh)
- 한국어 (ko)
- Español (es)
- Français (fr)
- Deutsch (de)
- Italiano (it)
- Português (pt)
- Русский (ru)

## 🛠️ 技術スタック

- **本番環境**: Cloudflare Workers
- **開発環境**: Bun
- **フレームワーク**: Hono
- **AI モデル**: Workers AI
- **言語**: TypeScript

## 📦 セットアップ

### 前提条件

- [Bun](https://bun.sh/) がインストールされていること
- Cloudflare アカウント

### インストール

```bash
# 依存関係のインストール
bun install
```

## 🏃 開発

### ローカル開発サーバーの起動

```bash
bunx wrangler dev
```

ブラウザで `http://localhost:8787` を開いてアプリケーションにアクセスできます。

### API エンドポイント

#### POST /api/translate

テキストを翻訳します。

**リクエスト:**
```json
{
  "text": "Hello, World!",
  "source_lang": "en",  // オプション
  "target_lang": "ja"
}
```

**レスポンス:**
```json
{
  "translated_text": "こんにちは、世界!",
  "source_lang": "en",
  "target_lang": "ja"
}
```

#### GET /api/health

ヘルスチェックエンドポイント。

**レスポンス:**
```json
{
  "status": "ok"
}
```

## 🚢 デプロイ

### Cloudflare Workers へのデプロイ

```bash
bunx wrangler deploy
```

初回デプロイ時は Cloudflare へのログインが必要です。

## 📁 プロジェクト構造

```
workers-ai-sample/
├── src/
│   ├── index.ts              # メインエントリーポイント
│   ├── routes/
│   │   └── translate.ts      # 翻訳 API ルート
│   ├── types/
│   │   └── index.ts          # 型定義
│   └── public/
│       ├── index.html        # Web UI
│       ├── style.css         # スタイル
│       └── app.js            # フロントエンド JavaScript
├── wrangler.toml             # Cloudflare Workers 設定
├── package.json
├── tsconfig.json
└── README.md
```

## 🔑 環境変数

必要な環境変数はありません。Workers AI バインディングは `wrangler.toml` で設定されています。

## 💡 使い方

1. ブラウザでアプリケーションを開く
2. 翻訳元の言語を選択（Auto Detect も可能）
3. 翻訳先の言語を選択
4. テキストを入力
5. "Translate" ボタンをクリック
6. 翻訳結果をコピー（必要に応じて）

## 🎯 今後の機能拡張予定

- [ ] 翻訳履歴の保存
- [ ] お気に入り翻訳の保存
- [ ] 音声入力対応
- [ ] より多くの言語サポート
- [ ] ダークモードのサポート
- [ ] レート制限の実装

## 📝 ライセンス

MIT License

## 🤝 コントリビューション

Issue や Pull Request を歓迎します！

## 📚 参考リンク

- [Cloudflare Workers AI](https://developers.cloudflare.com/workers-ai/)
- [Hono](https://hono.dev/)
- [Bun](https://bun.sh/)

