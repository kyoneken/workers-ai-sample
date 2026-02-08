import { Hono } from 'hono';
import { cors } from 'hono/cors';
import type { Env } from './types';
import translate from './routes/translate';

const app = new Hono<{ Bindings: Env }>();

// CORS 設定
app.use('/*', cors());

// API ルート設定
app.route('/api/translate', translate);

// ヘルスチェック
app.get('/api/health', (c) => {
  return c.json({ status: 'ok' });
});

export default app;
