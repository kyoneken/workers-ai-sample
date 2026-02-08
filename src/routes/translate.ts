import { Hono } from 'hono';
import type { Env, TranslateRequest, TranslateResponse } from '../types';

const translate = new Hono<{ Bindings: Env }>();

translate.post('/', async (c) => {
  try {
    const body = await c.req.json<TranslateRequest>();
    const { text, source_lang, target_lang } = body;

    if (!text || !target_lang) {
      return c.json({ error: 'text and target_lang are required' }, 400);
    }

    // Workers AI の翻訳モデルを使用
    const aiParams: any = {
      text,
      target_lang,
    };
    
    // source_lang が指定されている場合のみ追加
    if (source_lang) {
      aiParams.source_lang = source_lang;
    }

    const response = await c.env.AI.run('@cf/meta/m2m100-1.2b', aiParams);

    const result: TranslateResponse = {
      translated_text: response.translated_text,
      source_lang: source_lang,
      target_lang,
    };

    return c.json(result);
  } catch (error) {
    console.error('Translation error:', error);
    return c.json({ error: 'Translation failed' }, 500);
  }
});

export default translate;
