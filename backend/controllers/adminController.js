import jwt from 'jsonwebtoken';
import crypto from 'crypto';
import dotenv from 'dotenv';
import { sendTelegramMessage } from '../services/telegram.js';
dotenv.config();

function safeCompare(a, b) {
  const ha = crypto.createHash('sha256').update(String(a)).digest();
  const hb = crypto.createHash('sha256').update(String(b)).digest();
  return crypto.timingSafeEqual(ha, hb);
}

export const adminController = {
  login(req, res) {
    const { password } = req.body;
    const ip = req.ip || req.headers['x-forwarded-for'] || 'неизвестен';

    const fail = () => {
      // Уведомляем в Telegram о каждой неудачной попытке — так видно,
      // если кто-то подбирает пароль от админки.
      sendTelegramMessage(
        `🔒 <b>Неудачная попытка входа в админку</b>\nIP: <code>${ip}</code>\nВремя: ${new Date().toLocaleString('ru')}`
      ).catch(() => {});
      return res.status(401).json({ error: 'Неверный пароль' });
    };

    if (typeof password !== 'string' || !password) return fail();
    if (!safeCompare(password, process.env.ADMIN_PASSWORD || '')) return fail();

    const token = jwt.sign(
      { role: 'admin' },
      process.env.JWT_SECRET,
      { expiresIn: '7d', algorithm: 'HS256' }
    );
    res.json({ token });
  },
};
