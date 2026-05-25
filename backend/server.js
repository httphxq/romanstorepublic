import express from 'express';
import cors from 'cors';
import path from 'path';
import { fileURLToPath } from 'url';
import dotenv from 'dotenv';
import helmet from 'helmet';
import rateLimit from 'express-rate-limit';
import routes from './routes/index.js';
import { pool } from './config/db.js';

dotenv.config();

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const app  = express();
const PORT = process.env.PORT || 3000;

// ── Безопасность ────────────────────────────────────────────────
// contentSecurityPolicy отключаем — он блокирует inline scripts в admin
app.use(helmet({
  contentSecurityPolicy: false,
  crossOriginEmbedderPolicy: false,
}));

// CORS — разрешаем локальную разработку
app.use(cors({
  origin: '*',
  credentials: true,
}));

// Rate limiting
const limiter = rateLimit({
  windowMs: 60 * 1000,
  max: 200,
  message: { error: 'Слишком много запросов, подождите минуту' },
  standardHeaders: true,
  legacyHeaders: false,
});
const leadsLimiter = rateLimit({
  windowMs: 60 * 1000,
  max: 10,
  message: { error: 'Подождите перед следующей отправкой' },
});

app.use('/api', limiter);
app.use('/api/leads', leadsLimiter);

app.use(express.json({ limit: '1mb' }));

// ── API ─────────────────────────────────────────────────────────
app.use('/api', routes);

// ── Админка ─────────────────────────────────────────────────────
app.use('/admin-panel', express.static(path.join(__dirname, '../admin')));

// ── Фронтенд ────────────────────────────────────────────────────
app.use(express.static(path.join(__dirname, '../frontend')));

// ── Умный fallback — не ломает навигацию ────────────────────────
app.get('*', (req, res) => {
  if (req.path.startsWith('/api')) {
    return res.status(404).json({ error: 'Not found' });
  }
  const htmlPath = path.join(
    __dirname, '../frontend',
    req.path.endsWith('.html') ? req.path : req.path + '.html'
  );
  res.sendFile(htmlPath, (err) => {
    if (err) res.sendFile(path.join(__dirname, '../frontend/index.html'));
  });
});

// ── Запуск ──────────────────────────────────────────────────────
app.listen(PORT, () => {
  console.log(`\n🌸 ROMANSTORE — ГИД запущен!`);
  console.log(`   Сайт:    http://localhost:${PORT}`);
  console.log(`   Админка: http://localhost:${PORT}/admin-panel`);
  console.log(`   API:     http://localhost:${PORT}/api\n`);
});

process.on('SIGTERM', () => { pool.end(() => process.exit(0)); });
process.on('uncaughtException',  (err) => console.error('Ошибка:', err));
process.on('unhandledRejection', (err) => console.error('Promise:', err));
