import { query } from '../config/db.js';
import { sendTelegramMessage, formatLeadMessage } from '../services/telegram.js';

export const leadsController = {
  // СОЗДАНИЕ ЗАЯВКИ
  async create(req, res) {
    try {
      const {
        first_name, last_name, contact, doctor_id, doctor_name, type, 
        quiz_stage, quiz_categories
      } = req.body;

      if (!contact) return res.status(400).json({ error: 'Контакт обязателен' });

      const { rows } = await query(
        `INSERT INTO leads
           (first_name, last_name, contact, doctor_id, doctor_name, type, quiz_stage, quiz_categories)
         VALUES ($1, $2, $3, $4, $5, $6, $7, $8) RETURNING *`,
        [
          first_name || null, 
          last_name || null, 
          contact, 
          doctor_id || null, 
          doctor_name || null, 
          type || 'book', 
          quiz_stage || null, 
          quiz_categories || null
        ]
      );

      const lead = rows[0];
      // Отправка в телеграм (не блокирует ответ сайта)
      sendTelegramMessage(formatLeadMessage(lead)).catch(() => {});
      
      res.json({ success: true, lead });
    } catch (err) {
      console.error('Ошибка в create lead:', err);
      res.status(500).json({ error: 'Ошибка сервера' });
    }
  },

  // ПОЛУЧЕНИЕ ВСЕХ (ДЛЯ АДМИНКИ)
  async getAll(req, res) {
    try {
      const { status } = req.query;
      
      // SQL запрос с JOIN, чтобы вытащить имя врача из таблицы doctors
      let sql = `
        SELECT 
          l.*, 
          d.name as db_doctor_name 
        FROM leads l 
        LEFT JOIN doctors d ON l.doctor_id = d.id
      `;
      
      const params = [];
      if (status) {
        params.push(status);
        sql += ` WHERE l.status = $1`;
      }
      sql += ` ORDER BY l.created_at DESC`;
      
      const { rows } = await query(sql, params);
      res.json({ leads: rows });
    } catch (err) {
      console.error('Ошибка в getAll leads:', err);
      res.status(500).json({ error: 'Ошибка сервера' });
    }
  },

  // ИЗМЕНЕНИЕ СТАТУСА (Именно эту функцию ищет роут PATCH)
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
      
      if (rows.length === 0) {
        return res.status(404).json({ error: 'Заявка не найдена' });
      }

      res.json({ success: true, lead: rows[0] });
    } catch (err) {
      console.error('Ошибка в updateStatus:', err);
      res.status(500).json({ error: 'Ошибка сервера' });
    }
  }
};


// import { query } from '../config/db.js';
// import { sendTelegramMessage, formatLeadMessage } from '../services/telegram.js';

// export const leadsController = {

//   async create(req, res) {
//     try {
//       const {
//         first_name, last_name, contact_method, contact,
//         question, doctor_id, doctor_name, type,
//         quiz_stage, quiz_categories
//       } = req.body;

//       if (!contact) return res.status(400).json({ error: 'Контакт обязателен' });

//       const { rows } = await query(
//         `INSERT INTO leads
//            (first_name, last_name, contact_method, contact, question,
//             doctor_id, doctor_name, type, quiz_stage, quiz_categories)
//          VALUES ($1,$2,$3,$4,$5,$6,$7,$8,$9,$10) RETURNING *`,
//         [first_name || null, last_name || null, contact_method || null, contact,
//          question || null, doctor_id || null, doctor_name || null,
//          type || 'book', quiz_stage || null, quiz_categories || null]
//       );

//       const lead = rows[0];

//       // Уведомление в Telegram (не блокирует ответ)
//       sendTelegramMessage(formatLeadMessage(lead)).catch(() => {});

//       res.json({ success: true, lead });
//     } catch (err) {
//       console.error(err);
//       res.status(500).json({ error: 'Ошибка создания заявки' });
//     }
//   },

//   // ADMIN: все лиды
//   async getAll(req, res) {
//     try {
//       const { status } = req.query;
//       let sql = `SELECT * FROM leads`;
//       const params = [];
//       if (status) { params.push(status); sql += ` WHERE status = $1`; }
//       sql += ` ORDER BY created_at DESC`;
//       const { rows } = await query(sql, params);
//       res.json({ leads: rows });
//     } catch (err) {
//       console.error(err);
//       res.status(500).json({ error: 'Ошибка сервера' });
//     }
//   },

//   // ADMIN: изменить статус
//   async updateStatus(req, res) {
//     try {
//       const { status } = req.body;
//       const allowed = ['new', 'processed', 'closed'];
//       if (!allowed.includes(status)) return res.status(400).json({ error: 'Неверный статус' });
//       const { rows } = await query(
//         `UPDATE leads SET status = $2 WHERE id = $1 RETURNING *`,
//         [req.params.id, status]
//       );
//       res.json({ lead: rows[0] });
//     } catch (err) {
//       res.status(500).json({ error: 'Ошибка обновления' });
//     }
//   },

  

  
// };
