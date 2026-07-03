import { query } from '../config/db.js';

export const reviewsController = {

  async getPublic(req, res) {
    try {
      const { rows } = await query(
        `SELECT r.*, d.name AS doctor_name, d.specialization AS doctor_spec, d.photo_url AS doctor_photo_url
         FROM reviews r
         LEFT JOIN doctors d ON d.id = r.doctor_id
         WHERE r.is_visible = TRUE
         ORDER BY r.created_at DESC
         LIMIT 20`
      );
      res.json({ reviews: rows });
    } catch (err) {
      console.error(err);
      res.status(500).json({ error: 'Ошибка сервера' });
    }
  },

  async getById(req, res) {
    try {
      const { rows } = await query(
        `SELECT r.*, d.name AS doctor_name, d.specialization AS doctor_spec, d.id AS doctor_id_ref, d.photo_url AS doctor_photo_url, d.id AS doctor_id_ref
         FROM reviews r
         LEFT JOIN doctors d ON d.id = r.doctor_id
         WHERE r.id = $1 AND r.is_visible = TRUE`,
        [req.params.id]
      );
      if (!rows.length) return res.status(404).json({ error: 'Отзыв не найден' });
      res.json({ review: rows[0] });
    } catch (err) {
      console.error(err);
      res.status(500).json({ error: 'Ошибка сервера' });
    }
  },

  async getAll(req, res) {
    try {
      const { rows } = await query(
        `SELECT r.*, d.name AS doctor_name
         FROM reviews r
         LEFT JOIN doctors d ON d.id = r.doctor_id
         ORDER BY r.created_at DESC`
      );
      res.json({ reviews: rows });
    } catch (err) {
      console.error(err);
      res.status(500).json({ error: 'Ошибка сервера' });
    }
  },

  async create(req, res) {
    try {
      const { doctor_id, author_name, rating, title, text, full_text, is_visible } = req.body;
      if (!author_name || !text) return res.status(400).json({ error: 'Имя и текст обязательны' });
      const { rows } = await query(
        `INSERT INTO reviews (doctor_id, author_name, rating, title, text, full_text, is_visible)
         VALUES ($1,$2,$3,$4,$5,$6,$7) RETURNING *`,
        [doctor_id || null, author_name, rating || 5.0, title || null, text, full_text || null, is_visible !== false]
      );
      res.json({ review: rows[0] });
    } catch (err) {
      console.error(err);
      res.status(500).json({ error: 'Ошибка создания отзыва' });
    }
  },

  async update(req, res) {
    try {
      const { author_name, rating, title, text, full_text, is_visible, doctor_id } = req.body;
      if (!author_name || !text) return res.status(400).json({ error: 'Имя и текст обязательны' });
      const { rows } = await query(
        `UPDATE reviews
         SET author_name=$2, rating=$3, title=$4, text=$5, full_text=$6, is_visible=$7, doctor_id=$8
         WHERE id=$1 RETURNING *`,
        [req.params.id, author_name, rating || 5.0, title || null, text, full_text || null, is_visible !== false, doctor_id || null]
      );
      if (!rows.length) return res.status(404).json({ error: 'Отзыв не найден' });
      res.json({ review: rows[0] });
    } catch (err) {
      console.error(err);
      res.status(500).json({ error: 'Ошибка обновления' });
    }
  },

  async toggleVisibility(req, res) {
    try {
      const { rows } = await query(
        `UPDATE reviews SET is_visible = NOT is_visible WHERE id = $1 RETURNING *`,
        [req.params.id]
      );
      res.json({ review: rows[0] });
    } catch (err) {
      res.status(500).json({ error: 'Ошибка обновления' });
    }
  },

  async remove(req, res) {
    try {
      await query('DELETE FROM reviews WHERE id = $1', [req.params.id]);
      res.json({ success: true });
    } catch (err) {
      res.status(500).json({ error: 'Ошибка удаления' });
    }
  },
};
