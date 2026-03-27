import fs from 'fs';
import path from 'path';
import dotenv from 'dotenv';

dotenv.config();

const trimList = (value, fallback) =>
  (value || fallback)
    .split(',')
    .map((s) => s.trim())
    .filter(Boolean);

const ensureDir = (dir) => {
  if (!fs.existsSync(dir)) fs.mkdirSync(dir, { recursive: true });
};

const dataDir = process.env.DATA_DIR || path.join(process.cwd(), 'data');
ensureDir(dataDir);

export const config = {
  keywords: trimList(process.env.KEYWORDS, 'react,frontend,next.js,typescript'),
  levels: trimList(process.env.LEVELS, 'junior,mid'),
  remoteOnly: process.env.REMOTE_ONLY !== 'false',
  sources: {
    rss: [
      { name: 'WeWorkRemotely', url: 'https://weworkremotely.com/categories/remote-front-end-programming-jobs.rss' },
      { name: 'Remotive', url: 'https://remotive.com/remote-jobs/frontend.rss' }
    ],
    remoteOk: { enabled: process.env.DISABLE_REMOTEOK !== 'true' },
    scraperSample: { enabled: false }
  },
  openai: {
    apiKey: process.env.OPENAI_API_KEY,
    enabled: process.env.ENABLE_AI_SCORE === 'true'
  },
  telegram: {
    token: process.env.TELEGRAM_BOT_TOKEN,
    chatId: process.env.TELEGRAM_CHAT_ID
  },
  email: {
    host: process.env.EMAIL_HOST,
    port: Number(process.env.EMAIL_PORT || 587),
    user: process.env.EMAIL_USER,
    pass: process.env.EMAIL_PASS,
    from: process.env.EMAIL_FROM,
    to: process.env.EMAIL_TO
  },
  cron: process.env.CRON_SCHEDULE || '0 */3 * * *',
  store: {
    sqlitePath: process.env.SQLITE_PATH || path.join(dataDir, 'jobs.sqlite'),
    jsonPath: process.env.JSON_STORE_PATH || path.join(dataDir, 'seen.json'),
    preferSqlite: process.env.PREFER_SQLITE !== 'false'
  }
};

export const log = {
  info: (...args) => console.log('[info]', ...args),
  warn: (...args) => console.warn('[warn]', ...args),
  error: (...args) => console.error('[error]', ...args)
};
