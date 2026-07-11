import pg from 'pg';
import dotenv from 'dotenv';
dotenv.config();

const { Pool } = pg;
const IS_PROD = process.env.NODE_ENV === 'production';

export const pool = new Pool({
  host:     process.env.DB_HOST     || 'localhost',
  port:     parseInt(process.env.DB_PORT || '5432'),
  database: process.env.DB_NAME     || 'romanstore_gid',
  user:     process.env.DB_USER     || 'postgres',
  password: process.env.DB_PASSWORD,

  // Управляемые Postgres (RDS, Yandex Cloud, Timeweb и т.п.) в проде обычно
  // требуют SSL. rejectUnauthorized: false нужен для самоподписанных
  // сертификатов облачных провайдеров — сам трафик всё равно шифруется.
  ssl: IS_PROD ? { rejectUnauthorized: false } : false,

  max: 20,
  idleTimeoutMillis: 30000,
  connectionTimeoutMillis: 5000,
  statement_timeout: 10000,
});

pool.on('error', (err) => {
  console.error('PostgreSQL error:', err);
});

export async function query(text, params) {
  const res = await pool.query(text, params);
  return res;
}
