import express from 'express';
import cors from 'cors';
import path from 'path';
import crypto from 'crypto';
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

if (process.env.TRUST_PROXY) {
  app.set('trust proxy', process.env.TRUST_PROXY === 'true' ? 1 : Number(process.env.TRUST_PROXY));
}

const log = {
  info:  (...args) => console.log(`[${new Date().toISOString()}] INFO `, ...args),
  warn:  (...args) => console.warn(`[${new Date().toISOString()}] WARN `, ...args),
  error: (...args) => console.error(`[${new Date().toISOString()}] ERROR`, ...args),
};

if (IS_PROD) {
  const missing = ['JWT_SECRET', 'ADMIN_PASSWORD', 'DB_PASSWORD']
    .filter((key) => !process.env[key]);
  if (missing.length) {
    log.error(`Отсутствуют обязательные переменные окружения: ${missing.join(', ')}`);
    process.exit(1);
  }
  if (process.env.JWT_SECRET.length < 32) {
    log.error('JWT_SECRET слишком короткий — нужно минимум 32 символа');
    process.exit(1);
  }
  if (process.env.ADMIN_PASSWORD.length < 12) {
    log.error('ADMIN_PASSWORD слишком короткий — нужно минимум 12 символов');
    process.exit(1);
  }
} else if (!process.env.JWT_SECRET) {
  process.env.JWT_SECRET = crypto.randomBytes(32).toString('hex');
  log.warn('JWT_SECRET не задан в .env — сгенерирован временный (только для разработки, токены слетят при перезапуске)');
}

// ── Helmet ───────────────────────────────────────────────────────
app.use(helmet({
  contentSecurityPolicy: false, // настраиваем ниже отдельно для /admin-panel и остального сайта
  crossOriginEmbedderPolicy: false,
}));

if (IS_PROD) {
  // Публичная часть сайта: инлайн-скрипты вынесены в файлы (см. cookieBanner.js,
  // FeedbackPage.js, ReviewDetailPage.js), поэтому unsafe-inline для script-src не нужен.
  const publicCSP = helmet.contentSecurityPolicy({
    directives: {
      defaultSrc:  ["'self'"],
      scriptSrc:   ["'self'", 'fonts.googleapis.com'],
      styleSrc:    ["'self'", "'unsafe-inline'", 'fonts.googleapis.com', 'fonts.gstatic.com'],
      fontSrc:     ["'self'", 'fonts.gstatic.com'],
      imgSrc:      ["'self'", 'data:', 'https:'],
      connectSrc:  ["'self'"],
    },
  });

  // Админка: там ещё много инлайн-скриптов в каждой странице — их вынос
  // в отдельные файлы это отдельная большая задача. Пока держим unsafe-inline
  // только здесь, за авторизацией (JWT), а не на публичных страницах.
  const adminCSP = helmet.contentSecurityPolicy({
    directives: {
      defaultSrc:  ["'self'"],
      scriptSrc:   ["'self'", "'unsafe-inline'", 'fonts.googleapis.com'],
      styleSrc:    ["'self'", "'unsafe-inline'", 'fonts.googleapis.com', 'fonts.gstatic.com'],
      fontSrc:     ["'self'", 'fonts.gstatic.com'],
      imgSrc:      ["'self'", 'data:', 'https:'],
      connectSrc:  ["'self'"],
    },
  });

  app.use((req, res, next) => {
    if (req.path.startsWith('/admin-panel') || req.path.startsWith('/api/admin')) {
      return adminCSP(req, res, next);
    }
    return publicCSP(req, res, next);
  });
}

// ── CORS ─────────────────────────────────────────────────────────
const ALLOWED_ORIGINS = IS_PROD
  ? (process.env.ALLOWED_ORIGINS || '').split(',').map(o => o.trim()).filter(Boolean)
  : ['http://localhost:3000', 'http://localhost:5173', 'http://127.0.0.1:3000'];

app.use(cors({
  origin: (origin, callback) => {
    if (!origin) return callback(null, true);
    if (!IS_PROD || ALLOWED_ORIGINS.includes(origin)) {
      return callback(null, true);
    }
    log.warn('CORS заблокировал:', origin);
    callback(new Error('Not allowed by CORS'));
  },
  credentials: true,
}));

app.use(express.json({ limit: '100kb' }));

app.use('/api', rateLimit({
  windowMs: 60 * 1000,
  max: 200,
  message: { error: 'Слишком много запросов, подождите минуту' },
  standardHeaders: true,
  legacyHeaders: false,
}));

app.use('/api/leads', rateLimit({
  windowMs: 60 * 1000,
  max: 5,
  message: { error: 'Подождите перед следующей отправкой' },
}));

app.use('/api/admin/login', rateLimit({
  windowMs: 15 * 60 * 1000,
  max: 10,
  message: { error: 'Слишком много попыток входа' },
}));

app.use((req, _res, next) => {
  if (!req.path.startsWith('/api')) return next();
  log.info(`${req.method} ${req.path}`);
  next();
});

app.use('/api', routes);

app.use('/admin-panel', express.static(path.join(__dirname, '../admin')));
app.use(express.static(path.join(__dirname, '../frontend')));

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

app.use((err, req, res, _next) => {
  log.error(`${req.method} ${req.path} →`, err.message);

  if (err.message === 'Not allowed by CORS') {
    return res.status(403).json({ error: 'Доступ запрещён' });
  }
  if (err.type === 'entity.parse.failed') {
    return res.status(400).json({ error: 'Неверный формат данных' });
  }

  const status = err.status || err.statusCode || 500;
  res.status(status).json({
    error: IS_PROD ? 'Внутренняя ошибка сервера' : err.message,
  });
});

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
