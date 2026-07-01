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
const IS_PROD = process.env.NODE_ENV === 'production';

// ── Логгер (простой, без зависимостей) ──────────────────────────
const log = {
  info:  (...args) => console.log(`[${new Date().toISOString()}] INFO `, ...args),
  warn:  (...args) => console.warn(`[${new Date().toISOString()}] WARN `, ...args),
  error: (...args) => console.error(`[${new Date().toISOString()}] ERROR`, ...args),
};

// ── Helmet ───────────────────────────────────────────────────────
app.use(helmet({
  // CSP отключаем только в разработке — в проде включить и настроить
  contentSecurityPolicy: IS_PROD ? {
    directives: {
      defaultSrc:  ["'self'"],
      scriptSrc:   ["'self'", "'unsafe-inline'", 'fonts.googleapis.com'],
      styleSrc:    ["'self'", "'unsafe-inline'", 'fonts.googleapis.com', 'fonts.gstatic.com'],
      fontSrc:     ["'self'", 'fonts.gstatic.com'],
      imgSrc:      ["'self'", 'data:', 'https:'],
      connectSrc:  ["'self'"],
    },
  } : false,
  crossOriginEmbedderPolicy: false,
}));

// ── CORS ─────────────────────────────────────────────────────────
const ALLOWED_ORIGINS = IS_PROD
  ? (process.env.ALLOWED_ORIGINS || '').split(',').map(o => o.trim()).filter(Boolean)
  : ['http://localhost:3000', 'http://localhost:5173', 'http://127.0.0.1:3000'];

app.use(cors({
  origin: (origin, callback) => {
    // Разрешаем запросы без origin (Postman, мобильные)
    if (!origin) return callback(null, true);
    if (!IS_PROD || ALLOWED_ORIGINS.includes(origin)) {
      return callback(null, true);
    }
    log.warn('CORS заблокировал:', origin);
    callback(new Error('Not allowed by CORS'));
  },
  credentials: true,
}));

// ── Размер запроса ───────────────────────────────────────────────
app.use(express.json({ limit: '100kb' }));

// ── Rate limit ───────────────────────────────────────────────────
// Общий лимит на API
app.use('/api', rateLimit({
  windowMs: 60 * 1000,
  max: 200,
  message: { error: 'Слишком много запросов, подождите минуту' },
  standardHeaders: true,
  legacyHeaders: false,
}));

// Строгий лимит на отправку заявок
app.use('/api/leads', rateLimit({
  windowMs: 60 * 1000,
  max: 5,
  message: { error: 'Подождите перед следующей отправкой' },
}));

// Лимит на логин в админку
app.use('/api/admin/login', rateLimit({
  windowMs: 15 * 60 * 1000, // 15 минут
  max: 10,
  message: { error: 'Слишком много попыток входа' },
}));

// ── Логирование запросов ─────────────────────────────────────────
app.use((req, _res, next) => {
  if (!req.path.startsWith('/api')) return next();
  log.info(`${req.method} ${req.path}`);
  next();
});

// ── API ──────────────────────────────────────────────────────────
app.use('/api', routes);

// ── Статика ──────────────────────────────────────────────────────
app.use('/admin-panel', express.static(path.join(__dirname, '../admin')));
app.use(express.static(path.join(__dirname, '../frontend')));

// ── Fallback для SPA ─────────────────────────────────────────────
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

// ── Централизованный обработчик ошибок ───────────────────────────
// Должен быть ПОСЛЕДНИМ middleware
app.use((err, req, res, _next) => {
  log.error(`${req.method} ${req.path} →`, err.message);

  // CORS ошибка
  if (err.message === 'Not allowed by CORS') {
    return res.status(403).json({ error: 'Доступ запрещён' });
  }

  // Ошибка парсинга JSON
  if (err.type === 'entity.parse.failed') {
    return res.status(400).json({ error: 'Неверный формат данных' });
  }

  // Всё остальное
  const status = err.status || err.statusCode || 500;
  res.status(status).json({
    error: IS_PROD ? 'Внутренняя ошибка сервера' : err.message,
  });
});

// ── Запуск ───────────────────────────────────────────────────────
app.listen(PORT, () => {
  log.info(`🌸 ROMANSTORE — ГИД запущен`);
  log.info(`   Сайт:    http://localhost:${PORT}`);
  log.info(`   Админка: http://localhost:${PORT}/admin-panel`);
  log.info(`   API:     http://localhost:${PORT}/api`);
  log.info(`   Режим:   ${IS_PROD ? 'PRODUCTION' : 'development'}`);
});

process.on('SIGTERM', () => { pool.end(() => process.exit(0)); });
process.on('uncaughtException',  (err) => log.error('Необработанная ошибка:', err));
process.on('unhandledRejection', (err) => log.error('Необработанный Promise:', err));
