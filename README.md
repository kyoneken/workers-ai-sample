# 🌐 Workers AI Translation App

Cloudflare Workers と Workers AI を使用したシンプルな翻訳アプリケーションです。

## ✨ 特徴

- 🤖 **2つの翻訳モード**
  - ⚡ **Standard**: Workers AI の翻訳専用モデル (`@cf/meta/m2m100-1.2b`) - 高速・効率的
  - 🧠 **LLM**: Llama 3.1 8B (`@cf/meta/llama-3.1-8b-instruct`) - 高度・文脈を考慮
- ⚡ エッジで高速に動作
- 🎨 レスポンシブな UI デザイン
- 📝 文字数カウント機能
- 📋 ワンクリックコピー機能
- 📚 翻訳履歴機能（セッションストレージ）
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

#### POST /api/translate (Standard Mode)

翻訳専用モデルを使用した高速翻訳。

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

#### POST /api/translate-llm (LLM Mode)

LLM を使用した高度な翻訳。文脈を考慮した翻訳が可能。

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
  "translated_text": "こんにちは、世界！",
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
2. 翻訳モードを選択（Standard または LLM）
3. 翻訳元の言語を選択（Auto Detect も可能）
4. 翻訳先の言語を選択
5. テキストを入力
6. "Translate" ボタンをクリック
7. 翻訳結果をコピー（必要に応じて）
8. 翻訳履歴から過去の翻訳を再利用

### 翻訳モードの選択

- **⚡ Standard**: 高速で効率的な翻訳。日常的な翻訳に最適
- **🧠 LLM**: より高度で文脈を考慮した翻訳。ビジネス文書や専門的な内容に推奨

## 🎯 今後の機能拡張予定

- [ ] 永続的な翻訳履歴（KV ストレージ使用）
- [ ] お気に入り翻訳の保存
- [ ] 音声入力対応
- [ ] より多くの言語サポート
- [ ] ダークモードのサポート
- [ ] レート制限の実装
- [ ] バッチ翻訳機能
- [ ] カスタムプロンプト機能（LLM モード）

## 📊 翻訳モードの比較

| 特徴 | Standard (m2m100) | LLM (Llama 3.1) |
|------|-------------------|-----------------|
| 速度 | ⚡⚡⚡ 高速 | ⚡⚡ 普通 |
| 精度 | ✅ 高い | ✅✅ より高い |
| 文脈理解 | ⭕ 基本的 | ✅ 高度 |
| コスト | 💵 低 | 💵💵 中 |
| 用途 | 日常会話、一般文書 | ビジネス、専門文書 |

## 📝 ライセンス

MIT License

## 🤝 コントリビューション

Issue や Pull Request を歓迎します！

## 📚 参考リンク

- [Cloudflare Workers AI](https://developers.cloudflare.com/workers-ai/)
- [Hono](https://hono.dev/)
- [Bun](https://bun.sh/)

