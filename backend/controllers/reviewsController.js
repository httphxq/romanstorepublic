import { query } from '../config/db.js';

export const reviewsController = {

  // Публичный: для главной страницы (только видимые, любые врачи)
  async getPublic(req, res) {
    try {
      const { rows } = await query(
        `SELECT r.*, d.name AS doctor_name, d.specialization AS doctor_spec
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

  // Админ: все отзывы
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

  // Админ: создать отзыв
  async create(req, res) {
    try {
      const { doctor_id, author_name, rating, title, text, is_visible } = req.body;
      if (!author_name || !text) return res.status(400).json({ error: 'Имя и текст обязательны' });
      const { rows } = await query(
        `INSERT INTO reviews (doctor_id, author_name, rating, title, text, is_visible)
         VALUES ($1, $2, $3, $4, $5, $6) RETURNING *`,
        [doctor_id || null, author_name, rating || 5.0, title || null, text, is_visible !== false]
      );
      res.json({ review: rows[0] });
    } catch (err) {
      console.error(err);
      res.status(500).json({ error: 'Ошибка создания отзыва' });
    }
  },

  // Админ: скрыть/показать отзыв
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

  // Админ: удалить отзыв
  async remove(req, res) {
    try {
      await query('DELETE FROM reviews WHERE id = $1', [req.params.id]);
      res.json({ success: true });
    } catch (err) {
      res.status(500).json({ error: 'Ошибка удаления' });
    }
  },

  async update(req, res) {
    try {
      const { author_name, rating, title, text, is_visible, doctor_id } = req.body;
      const { rows } = await query(
        `UPDATE reviews
        SET author_name=$2, rating=$3, title=$4, text=$5, is_visible=$6, doctor_id=$7
        WHERE id=$1 RETURNING *`,
        [req.params.id, author_name, rating || 5.0, title || null, text, is_visible !== false, doctor_id || null]
      );
      if (!rows.length) return res.status(404).json({ error: 'Отзыв не найден' });
      res.json({ review: rows[0] });
    } catch (err) {
      console.error(err);
      res.status(500).json({ error: 'Ошибка обновления отзыва' });
    }
  },

};
