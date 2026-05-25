import jwt from 'jsonwebtoken';
import dotenv from 'dotenv';
dotenv.config();

export const adminController = {
  login(req, res) {
    const { password } = req.body;
    if (password !== process.env.ADMIN_PASSWORD) {
      return res.status(401).json({ error: 'Неверный пароль' });
    }
    const token = jwt.sign(
      { role: 'admin' },
      process.env.JWT_SECRET || 'secret',
      { expiresIn: '7d' }
    );
    res.json({ token });
  },
};
