# Workers AI のプロンプト解説

## 📊 2つのアプローチの比較

### 1️⃣ 翻訳専用モデル（m2m100-1.2b）- 現在の実装

**モデル:** `@cf/meta/m2m100-1.2b`

**送信内容:**
```typescript
{
  text: "Hello, World!",
  source_lang: "en",  // オプション
  target_lang: "ja"
}
```

**特徴:**
- ✅ 翻訳専用に最適化されている
- ✅ 高速（小さいモデルサイズ）
- ✅ シンプルなパラメータ
- ✅ 100言語以上をサポート
- ❌ プロンプトでカスタマイズ不可

**ユースケース:** 標準的な翻訳タスク

---

### 2️⃣ LLM ベースの翻訳（Llama など）

**モデル:** `@cf/meta/llama-3.1-8b-instruct`

**送信内容（プロンプト）:**
```typescript
{
  prompt: `Translate the following text from English to Japanese.
Only provide the translation, without any explanations or additional text.

Text to translate: "Hello, World!"

Translation:`,
  max_tokens: 512,
  temperature: 0.2
}
```

**特徴:**
- ✅ プロンプトで柔軟にカスタマイズ可能
- ✅ 文脈を考慮した翻訳
- ✅ トーンやスタイルの指定が可能
- ✅ 追加の指示を与えられる
- ❌ 処理時間が長い
- ❌ コストが高い

**ユースケース:** 
- ビジネス文書の翻訳（フォーマル）
- クリエイティブな翻訳（詩、小説）
- 専門用語の翻訳
- 文化的配慮が必要な翻訳

---

## 📝 プロンプトの例（LLM ベース）

### 基本的な翻訳
```
Translate the following text from English to Japanese.
Only provide the translation, without any explanations or additional text.

Text to translate: "Hello, World!"

Translation:
```

### フォーマルな翻訳
```
Translate the following text from English to Japanese in a formal, business-appropriate tone.

Text to translate: "We appreciate your business."

Translation:
```

### カジュアルな翻訳
```
Translate the following text from English to Japanese in a casual, friendly tone.

Text to translate: "Hey, what's up?"

Translation:
```

### 専門用語の翻訳
```
Translate the following technical text from English to Japanese.
Preserve technical terms where appropriate.

Text to translate: "The API endpoint returns a JSON response."

Translation:
```

---

## 🔧 実装の選び方

### m2m100-1.2b を使うべき場合：
- 標準的な翻訳が必要
- 速度重視
- コスト重視
- シンプルな実装が必要

### LLM を使うべき場合：
- トーンやスタイルの指定が必要
- 文脈を考慮した翻訳が必要
- 専門的な翻訳が必要
- プロンプトでカスタマイズしたい

---

## 💰 コスト比較（概算）

| モデル | 相対コスト | 速度 |
|--------|-----------|------|
| m2m100-1.2b | 💵 低 | ⚡⚡⚡ |
| Llama 3.1 8B | 💵💵 中 | ⚡⚡ |

---

## 🚀 両方を実装する方法

現在のアプリに LLM オプションを追加することもできます：

```typescript
// ルーティング
app.route('/api/translate', translate);           // 標準翻訳
app.route('/api/translate-llm', translateLlm);    // LLM ベース翻訳
```

UI で切り替え可能にすることもできます！
