import { Hono } from 'hono';
import { cors } from 'hono/cors';
import type { Env } from './types';
import translate from './routes/translate';
import translateLlm from './routes/translate-llm';

const app = new Hono<{ Bindings: Env }>();

// CORS 設定
app.use('/*', cors());

// API ルート設定
app.route('/api/translate', translate);           // 標準翻訳（m2m100）
app.route('/api/translate-llm', translateLlm);    // LLM ベース翻訳

// ヘルスチェック
app.get('/api/health', (c) => {
  return c.json({ status: 'ok' });
});

export default app;
