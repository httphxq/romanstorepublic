import { query } from '../config/db.js';

export const articlesController = {

  async getAll(req, res) {
    try {
      const { limit = 50, tag, featured } = req.query;
      let sql = `SELECT * FROM articles WHERE is_active = TRUE`;
      const params = [];

      if (tag) {
        params.push(tag);
        sql += ` AND tag = $${params.length}`;
      }
      if (featured === 'true') {
        sql += ` AND is_featured = TRUE`;
      }

      sql += ` ORDER BY is_featured DESC, published_at DESC LIMIT $${params.length + 1}`;
      params.push(limit);

      const { rows } = await query(sql, params);

      // Разделяем: рекомендованные (is_featured=true) и обычные
      const featuredArticles = rows.filter(a => a.is_featured);
      const standardArticles = rows.filter(a => !a.is_featured);

      res.json({ articles: rows, featured: featuredArticles, standard: standardArticles });
    } catch (err) {
      console.error(err);
      res.status(500).json({ error: 'Ошибка сервера' });
    }
  },

  async getById(req, res) {
    try {
      const { rows } = await query(
        'SELECT * FROM articles WHERE id = $1 AND is_active = TRUE',
        [req.params.id]
      );
      if (!rows.length) return res.status(404).json({ error: 'Статья не найдена' });
      const article = rows[0];

      const { rows: doctors } = await query(
        `SELECT d.* FROM doctors d
         JOIN article_doctors ad ON d.id = ad.doctor_id
         WHERE ad.article_id = $1 AND d.is_active = TRUE`,
        [article.id]
      );
      res.json({ article: { ...article, doctors } });
    } catch (err) {
      console.error(err);
      res.status(500).json({ error: 'Ошибка сервера' });
    }
  },

  // ADMIN: создать
  async create(req, res) {
    try {
      const {
        title, subtitle, tag, excerpt, content, image_url,
        partner_name, partner_logo_url, is_featured
      } = req.body;
      if (!title) return res.status(400).json({ error: 'Заголовок обязателен' });

      const { rows } = await query(
        `INSERT INTO articles
           (title, subtitle, tag, excerpt, content, image_url, partner_name, partner_logo_url, is_featured)
         VALUES ($1,$2,$3,$4,$5,$6,$7,$8,$9) RETURNING *`,
        [title, subtitle || null, tag || null, excerpt || null, content || null,
         image_url || null, partner_name || null, partner_logo_url || null, is_featured === true || is_featured === 'true']
      );
      res.json({ article: rows[0] });
    } catch (err) {
      console.error(err);
      res.status(500).json({ error: 'Ошибка создания статьи' });
    }
  },

  // ADMIN: обновить
  async update(req, res) {
    try {
      const {
        title, subtitle, tag, excerpt, content, image_url,
        partner_name, partner_logo_url, is_featured
      } = req.body;
      const { rows } = await query(
        `UPDATE articles
         SET title=$2, subtitle=$3, tag=$4, excerpt=$5, content=$6,
             image_url=$7, partner_name=$8, partner_logo_url=$9, is_featured=$10
         WHERE id=$1 RETURNING *`,
        [req.params.id, title, subtitle, tag, excerpt, content,
         image_url, partner_name, partner_logo_url, is_featured === true || is_featured === 'true']
      );
      res.json({ article: rows[0] });
    } catch (err) {
      console.error(err);
      res.status(500).json({ error: 'Ошибка обновления' });
    }
  },

  // ADMIN: удалить (мягкое)
  async remove(req, res) {
    try {
      await query('UPDATE articles SET is_active = FALSE WHERE id = $1', [req.params.id]);
      res.json({ success: true });
    } catch (err) {
      res.status(500).json({ error: 'Ошибка удаления' });
    }
  },
};
