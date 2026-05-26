import { query } from '../config/db.js';
import { sendTelegramMessage, formatLeadMessage } from '../services/telegram.js';

export const leadsController = {

  // СОЗДАНИЕ ЗАЯВКИ
  async create(req, res) {
    try {
      const {
        firstName,
        lastName,
        contactMethod,
        contact,
        question,
        doctorId,
        doctorName,
        type,
        quizStage,
        quizCategories
      } = req.body;

      if (!contact) {
        return res.status(400).json({ error: 'Контакт обязателен' });
      }

      const { rows } = await query(
        `INSERT INTO leads
          (first_name, last_name, contact_method, contact,
           question, doctor_id, doctor_name, type,
           quiz_stage, quiz_categories)
         VALUES ($1,$2,$3,$4,$5,$6,$7,$8,$9,$10)
         RETURNING *`,
        [
          firstName || null,
          lastName || null,
          contactMethod || null,
          contact,
          question || null,
          doctorId || null,
          doctorName || null,
          type || 'book',
          quizStage || null,
          quizCategories || null
        ]
      );

      const lead = rows[0];

      // Telegram (не блокирует ответ)
      sendTelegramMessage(formatLeadMessage(lead)).catch(() => {});

      res.json({ success: true, lead });
    } catch (err) {
      console.error('Ошибка create lead:', err);
      res.status(500).json({ error: 'Ошибка сервера' });
    }
  },

  // ПОЛУЧЕНИЕ ВСЕХ ЛИДОВ
  async getAll(req, res) {
    try {
      const { status } = req.query;

      let sql = `
        SELECT l.*,
               d.name as db_doctor_name
        FROM leads l
        LEFT JOIN doctors d ON l.doctor_id = d.id
      `;

      const params = [];

      if (status) {
        sql += ` WHERE l.status = $1`;
        params.push(status);
      }

      sql += ` ORDER BY l.created_at DESC`;

      const { rows } = await query(sql, params);

      res.json({ leads: rows });
    } catch (err) {
      console.error('Ошибка getAll leads:', err);
      res.status(500).json({ error: 'Ошибка сервера' });
    }
  },

  // ОБНОВЛЕНИЕ СТАТУСА
  async updateStatus(req, res) {
    try {
      const { status } = req.body;
      const { id } = req.params;

      const allowed = ['new', 'processed', 'closed'];

      if (!allowed.includes(status)) {
        return res.status(400).json({ error: 'Неверный статус' });
      }

      const { rows } = await query(
        `UPDATE leads SET status = $2 WHERE id = $1 RETURNING *`,
        [id, status]
      );

      if (!rows.length) {
        return res.status(404).json({ error: 'Заявка не найдена' });
      }

      res.json({ success: true, lead: rows[0] });
    } catch (err) {
      console.error('Ошибка updateStatus:', err);
      res.status(500).json({ error: 'Ошибка сервера' });
    }
  }
};
