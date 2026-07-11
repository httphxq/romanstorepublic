import jwt from 'jsonwebtoken';
import crypto from 'crypto';
import dotenv from 'dotenv';
dotenv.config();

function safeCompare(a, b) {
  const ha = crypto.createHash('sha256').update(String(a)).digest();
  const hb = crypto.createHash('sha256').update(String(b)).digest();
  return crypto.timingSafeEqual(ha, hb);
}

export const adminController = {
  login(req, res) {
    const { password } = req.body;

    if (typeof password !== 'string' || !password) {
      return res.status(401).json({ error: 'Неверный пароль' });
    }
    if (!safeCompare(password, process.env.ADMIN_PASSWORD || '')) {
      return res.status(401).json({ error: 'Неверный пароль' });
    }

    const token = jwt.sign(
      { role: 'admin' },
      process.env.JWT_SECRET,
      { expiresIn: '7d', algorithm: 'HS256' }
    );
    res.json({ token });
  },
};
