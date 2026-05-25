import { pool } from './db.js';

async function init() {
  try {
    await pool.query('SELECT 1');
    console.log('✅ База данных подключена');
  } catch (err) {
    console.error('❌ Ошибка подключения к БД:', err.message);
  } finally {
    await pool.end();
  }
}

init();
