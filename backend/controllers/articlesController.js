import sanitizeHtml from 'sanitize-html';
import { query } from '../config/db.js';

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

export const articlesController = {

  async getAll(req, res) {
    try {
      const { limit = 50, tag, featured } = req.query;
      let sql = `
        SELECT a.*,
               COUNT(ad.doctor_id) AS doctor_count
        FROM articles a
        LEFT JOIN article_doctors ad ON a.id = ad.article_id
        WHERE a.is_active = TRUE
      `;
      const params = [];

      if (tag)             { params.push(tag); sql += ` AND a.tag = $${params.length}`; }
      if (featured === 'true') { sql += ` AND a.is_featured = TRUE`; }

      sql += ` GROUP BY a.id ORDER BY a.is_featured DESC, a.published_at DESC LIMIT $${params.length + 1}`;
      params.push(limit);

      const { rows } = await query(sql, params);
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

  async getDoctors(req, res) {
    try {
      const { rows } = await query(
        `SELECT d.* FROM doctors d
         JOIN article_doctors ad ON d.id = ad.doctor_id
         WHERE ad.article_id = $1`,
        [req.params.id]
      );
      res.json({ doctors: rows });
    } catch (err) {
      console.error(err);
      res.status(500).json({ error: 'Ошибка сервера' });
    }
  },

  async create(req, res) {
    try {
      const {
        title, subtitle, tag, excerpt, content, image_url,
        partner_name, partner_logo_url, is_featured, doctor_ids,
      } = req.body;
      if (!title) return res.status(400).json({ error: 'Заголовок обязателен' });

      const { rows } = await query(
        `INSERT INTO articles
           (title, subtitle, tag, excerpt, content, image_url, partner_name, partner_logo_url, is_featured)
         VALUES ($1,$2,$3,$4,$5,$6,$7,$8,$9) RETURNING *`,
        [title, subtitle || null, tag || null, excerpt || null, cleanContent(content) || null,
         image_url || null, partner_name || null, partner_logo_url || null,
         is_featured === true || is_featured === 'true']
      );
      const article = rows[0];

      if (Array.isArray(doctor_ids) && doctor_ids.length) {
        await _setArticleDoctors(article.id, doctor_ids);
      }

      res.json({ article });
    } catch (err) {
      console.error(err);
      res.status(500).json({ error: 'Ошибка создания статьи' });
    }
  },

  async update(req, res) {
    try {
      const {
        title, subtitle, tag, excerpt, content, image_url,
        partner_name, partner_logo_url, is_featured, doctor_ids,
      } = req.body;

      const { rows } = await query(
        `UPDATE articles
         SET title=$2, subtitle=$3, tag=$4, excerpt=$5, content=$6,
             image_url=$7, partner_name=$8, partner_logo_url=$9, is_featured=$10
         WHERE id=$1 RETURNING *`,
        [req.params.id, title, subtitle, tag, excerpt, cleanContent(content),
         image_url, partner_name, partner_logo_url,
         is_featured === true || is_featured === 'true']
      );
      if (!rows.length) return res.status(404).json({ error: 'Статья не найдена' });

      if (Array.isArray(doctor_ids)) {
        await _setArticleDoctors(req.params.id, doctor_ids);
      }

      res.json({ article: rows[0] });
    } catch (err) {
      console.error(err);
      res.status(500).json({ error: 'Ошибка обновления' });
    }
  },

  async remove(req, res) {
    try {
      await query('UPDATE articles SET is_active = FALSE WHERE id = $1', [req.params.id]);
      res.json({ success: true });
    } catch (err) {
      res.status(500).json({ error: 'Ошибка удаления' });
    }
  },
};

async function _setArticleDoctors(articleId, doctorIds) {
  await query('DELETE FROM article_doctors WHERE article_id = $1', [articleId]);
  if (!doctorIds.length) return;
  const values = doctorIds.map((_, i) => `($1, $${i + 2})`).join(', ');
  await query(
    `INSERT INTO article_doctors (article_id, doctor_id) VALUES ${values}`,
    [articleId, ...doctorIds]
  );
}
