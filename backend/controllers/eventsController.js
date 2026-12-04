import { query } from '../config/db.js';
import { sendTelegramMessage, escapeTelegramHtml } from '../services/telegram.js';
import sanitizeHtml from 'sanitize-html';

const SANITIZE_OPTIONS = {
  allowedTags: [
    'p', 'br', 'b', 'strong', 'i', 'em', 'u', 'a', 'ul', 'ol', 'li',
    'h2', 'h3', 'h4', 'blockquote', 'img', 'span',
  ],
  allowedAttributes: {
    a:   ['href', 'target', 'rel'],
    img: ['src', 'alt'],
  },
  allowedSchemes: ['http', 'https', 'mailto'],
  transformTags: {
    a: sanitizeHtml.simpleTransform('a', { rel: 'noopener noreferrer' }),
  },
};

function cleanContent(html) {
  if (!html) return html;
  return sanitizeHtml(html, SANITIZE_OPTIONS);
}

export const eventsController = {

  async getAll(req, res) {
    try {
      const { limit = 100 } = req.query;
      const { rows } = await query(
        `SELECT * FROM events
         WHERE is_active = TRUE
         ORDER BY is_past ASC, event_date DESC NULLS LAST, published_at DESC
         LIMIT $1`,
        [limit]
      );
      const upcoming = rows.filter(e => !e.is_past);
      const past     = rows.filter(e => e.is_past);
      res.json({ events: rows, upcoming, past });
    } catch (err) {
      console.error(err);
      res.status(500).json({ error: 'Ошибка сервера' });
    }
  },

  async getById(req, res) {
    try {
      const { rows } = await query(
        'SELECT * FROM events WHERE id = $1 AND is_active = TRUE',
        [req.params.id]
      );
      if (!rows.length) return res.status(404).json({ error: 'Мероприятие не найдено' });
      res.json({ event: rows[0] });
    } catch (err) {
      console.error(err);
      res.status(500).json({ error: 'Ошибка сервера' });
    }
  },

  async signup(req, res) {
    try {
      const { id } = req.params;
      const { fullName, contactMethod, contact } = req.body;

      const { rows: eventRows } = await query(
        'SELECT id, title, is_past, is_active FROM events WHERE id = $1',
        [id]
      );
      const event = eventRows[0];
      if (!event || !event.is_active) {
        return res.status(404).json({ error: 'Мероприятие не найдено' });
      }
      if (event.is_past) {
        return res.status(400).json({ error: 'Запись на прошедшее мероприятие недоступна' });
      }

      const { rows } = await query(
        `INSERT INTO event_signups (event_id, event_title, full_name, contact_method, contact)
         VALUES ($1,$2,$3,$4,$5) RETURNING *`,
        [event.id, event.title, fullName.trim(), contactMethod || null, contact.trim()]
      );

      const signup = rows[0];
      const methodLabel = { phone: '📞 Телефон', telegram: '✈️ Telegram', whatsapp: '💬 WhatsApp' };
      sendTelegramMessage(`
🎉 <b>Новая запись на мероприятие — ROMANSTORE ГИД</b>

<b>Мероприятие:</b> ${escapeTelegramHtml(event.title)}
<b>Имя:</b> ${escapeTelegramHtml(signup.full_name)}
<b>Контакт:</b> ${escapeTelegramHtml(methodLabel[signup.contact_method] || signup.contact_method || '—')}: <code>${escapeTelegramHtml(signup.contact)}</code>
      `.trim()).catch(console.error);

      res.json({ success: true, signup });
    } catch (err) {
      console.error('Ошибка signup:', err);
      res.status(500).json({ error: 'Ошибка сервера' });
    }
  },

  async adminGetAll(req, res) {
    try {
      const { rows } = await query(
        `SELECT e.*,
                (SELECT COUNT(*) FROM event_signups s WHERE s.event_id = e.id) AS signup_count
         FROM events e
         ORDER BY e.is_past ASC, e.event_date DESC NULLS LAST, e.created_at DESC`
      );
      res.json({ events: rows });
    } catch (err) {
      console.error(err);
      res.status(500).json({ error: 'Ошибка сервера' });
    }
  },

  async create(req, res) {
    try {
      const {
        title, subtitle, tag, excerpt, content, image_url,
        event_date, location, is_past, is_featured,
      } = req.body;
      if (!title) return res.status(400).json({ error: 'Заголовок обязателен' });

      const { rows } = await query(
        `INSERT INTO events
           (title, subtitle, tag, excerpt, content, image_url, event_date, location, is_past, is_featured)
         VALUES ($1,$2,$3,$4,$5,$6,$7,$8,$9,$10) RETURNING *`,
        [title, subtitle || null, tag || null, excerpt || null, cleanContent(content) || null,
         image_url || null, event_date || null, location || null,
         is_past === true || is_past === 'true',
         is_featured === true || is_featured === 'true']
      );
      res.json({ event: rows[0] });
    } catch (err) {
      console.error(err);
      res.status(500).json({ error: 'Ошибка создания мероприятия' });
    }
  },

  async update(req, res) {
    try {
      const {
        title, subtitle, tag, excerpt, content, image_url,
        event_date, location, is_past, is_featured,
      } = req.body;

      const { rows } = await query(
        `UPDATE events
         SET title=$2, subtitle=$3, tag=$4, excerpt=$5, content=$6, image_url=$7,
             event_date=$8, location=$9, is_past=$10, is_featured=$11
         WHERE id=$1 RETURNING *`,
        [req.params.id, title, subtitle, tag, excerpt, cleanContent(content), image_url,
         event_date || null, location,
         is_past === true || is_past === 'true',
         is_featured === true || is_featured === 'true']
      );
      if (!rows.length) return res.status(404).json({ error: 'Мероприятие не найдено' });
      res.json({ event: rows[0] });
    } catch (err) {
      console.error(err);
      res.status(500).json({ error: 'Ошибка обновления' });
    }
  },

  async remove(req, res) {
    try {
      await query('UPDATE events SET is_active = FALSE WHERE id = $1', [req.params.id]);
      res.json({ success: true });
    } catch (err) {
      res.status(500).json({ error: 'Ошибка удаления' });
    }
  },

  async getSignups(req, res) {
    try {
      const { status, eventId } = req.query;
      let sql = 'SELECT * FROM event_signups WHERE 1=1';
      const params = [];
      if (status)  { params.push(status);  sql += ` AND status = $${params.length}`; }
      if (eventId) { params.push(eventId); sql += ` AND event_id = $${params.length}`; }
      sql += ' ORDER BY created_at DESC';

      const { rows } = await query(sql, params);
      res.json({ signups: rows });
    } catch (err) {
      console.error(err);
      res.status(500).json({ error: 'Ошибка сервера' });
    }
  },

  async updateSignupStatus(req, res) {
    try {
      const { status } = req.body;
      const { rows } = await query(
        'UPDATE event_signups SET status = $2 WHERE id = $1 RETURNING *',
        [req.params.id, status]
      );
      if (!rows.length) return res.status(404).json({ error: 'Заявка не найдена' });
      res.json({ success: true, signup: rows[0] });
    } catch (err) {
      console.error(err);
      res.status(500).json({ error: 'Ошибка сервера' });
    }
  },
};