import { Hono } from 'hono';
import type { Env, TranslateRequest, TranslateResponse } from '../types';

const translateLlm = new Hono<{ Bindings: Env }>();

// 言語名のマッピング
const LANGUAGE_NAMES: Record<string, string> = {
  en: 'English',
  ja: 'Japanese',
  zh: 'Chinese',
  ko: 'Korean',
  es: 'Spanish',
  fr: 'French',
  de: 'German',
  it: 'Italian',
  pt: 'Portuguese',
  ru: 'Russian',
};

translateLlm.post('/', async (c) => {
  try {
    const body = await c.req.json<TranslateRequest>();
    const { text, source_lang, target_lang } = body;

    if (!text || !target_lang) {
      return c.json({ error: 'text and target_lang are required' }, 400);
    }

    const sourceLangName = source_lang ? LANGUAGE_NAMES[source_lang] || source_lang : 'the source language';
    const targetLangName = LANGUAGE_NAMES[target_lang] || target_lang;

    // LLM 用のプロンプトを構築
    const prompt = `Translate the following text from ${sourceLangName} to ${targetLangName}.
Only provide the translation, without any explanations or additional text.

Text to translate: "${text}"

Translation:`;

    console.log('Sending prompt to LLM:', prompt);

    // Llama 3.1 8B を使用
    const response = await c.env.AI.run('@cf/meta/llama-3.1-8b-instruct', {
      prompt,
      max_tokens: 512,
      temperature: 0.2, // 低めに設定して一貫性のある翻訳を得る
    });

    // LLM のレスポンスから翻訳テキストを抽出
    const translatedText = response.response.trim();

    const result: TranslateResponse = {
      translated_text: translatedText,
      source_lang: source_lang,
      target_lang,
    };

    return c.json(result);
  } catch (error) {
    console.error('Translation error:', error);
    return c.json({ error: 'Translation failed' }, 500);
  }
});

export default translateLlm;
