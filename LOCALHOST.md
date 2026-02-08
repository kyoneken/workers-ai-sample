# 🚀 Localhost での起動方法

## 📋 前提条件

以下がインストールされていることを確認してください：
- [Bun](https://bun.sh/) - JavaScript ランタイム
- Git（リポジトリのクローン用）

## 🛠️ セットアップ手順

### 1. リポジトリのクローン（初回のみ）

```bash
git clone <repository-url>
cd workers-ai-sample
```

### 2. 依存関係のインストール（初回のみ）

```bash
bun install
```

**インストールされるもの:**
- Wrangler (Cloudflare Workers CLI)
- Hono (Web フレームワーク)
- TypeScript 関連パッケージ

## 🚀 開発サーバーの起動

### 基本コマンド

```bash
bunx wrangler dev
```

### 起動後の表示

```
⛅️ wrangler 4.63.0
───────────────────
Your Worker has access to the following bindings:
Binding            Resource      Mode
env.AI             AI            remote
env.ASSETS         Assets        local

⎔ Starting local server...
[wrangler:info] Ready on http://localhost:8787
```

### アクセス

ブラウザで以下のURLを開きます：

```
http://localhost:8787
```

## 🎮 開発サーバーの操作

起動中のターミナルで以下のキーが使えます：

- **`b`** - ブラウザを開く
- **`d`** - DevTools を開く
- **`c`** - コンソールをクリア
- **`x`** - サーバーを終了

## 🔍 動作確認

### 1. ヘルスチェック

```bash
curl http://localhost:8787/api/health
```

**期待される結果:**
```json
{"status":"ok"}
```

### 2. 翻訳テスト（Standard Mode）

```bash
curl -X POST http://localhost:8787/api/translate \
  -H "Content-Type: application/json" \
  -d '{"text": "Hello, World!", "source_lang": "en", "target_lang": "ja"}'
```

**期待される結果:**
```json
{
  "translated_text": "こんにちは、世界!",
  "source_lang": "en",
  "target_lang": "ja"
}
```

### 3. 翻訳テスト（LLM Mode）

```bash
curl -X POST http://localhost:8787/api/translate-llm \
  -H "Content-Type: application/json" \
  -d '{"text": "Hello, World!", "source_lang": "en", "target_lang": "ja"}'
```

## 🛑 サーバーの停止

### 方法1: キーボードショートカット
ターミナルで **`x`** キーを押す

### 方法2: Ctrl+C
ターミナルで **`Ctrl + C`** を押す

## ⚠️ トラブルシューティング

### ポートが既に使用されている

```bash
# ポート 8787 を使用しているプロセスを確認
lsof -i :8787

# プロセスを終了（PID は上記コマンドで確認）
kill <PID>
```

### Wrangler がインストールされていない

```bash
bun add -d wrangler
```

### AI バインディングのエラー

Workers AI は Cloudflare のリモートサービスを使用します。
初回実行時は Cloudflare へのログインが必要な場合があります：

```bash
bunx wrangler login
```

## 📝 開発のヒント

### ホットリロード

ファイルを編集すると自動的にリロードされます。
ブラウザをリフレッシュして変更を確認してください。

### ログの確認

サーバーのターミナルにリアルタイムでログが表示されます：
- API リクエスト
- エラーメッセージ
- AI モデルの実行ログ

### 別のポートで起動

デフォルトは 8787 ですが、変更も可能：

```bash
bunx wrangler dev --port 3000
```

## 🌐 本番環境へのデプロイ

開発が完了したら：

```bash
bunx wrangler deploy
```

初回は Cloudflare アカウントへのログインが必要です。

## 💡 次のステップ

- Web UI を開いて翻訳を試す
- Standard と LLM モードを比較
- 翻訳履歴機能を確認
- `PROMPTS.md` でプロンプトエンジニアリングを学ぶ
