import { query } from '../config/db.js';

export const doctorsController = {

  async getAll(req, res) {
    try {
      const { category, tier, limit = 100 } = req.query;

      let sql = `
        SELECT DISTINCT d.*,
          array_agg(DISTINCT dc.category_slug) FILTER (WHERE dc.category_slug IS NOT NULL) AS category_slugs
        FROM doctors d
        LEFT JOIN doctor_categories dc ON dc.doctor_id = d.id
        WHERE d.is_active = TRUE
          AND (d.active_until IS NULL OR d.active_until >= CURRENT_DATE)
      `;
      const params = [];

      if (category) {
        params.push(category);
        sql += ` AND (d.category_slug = $${params.length} OR dc.category_slug = $${params.length})`;
      }
      if (tier) {
        params.push(tier);
        sql += ` AND d.tier = $${params.length}`;
      }

      sql += ` GROUP BY d.id ORDER BY d.tier DESC, d.sort_order DESC, d.created_at DESC`;
      sql += ` LIMIT $${params.length + 1}`;
      params.push(limit);

      const { rows } = await query(sql, params);
      res.json({
        doctors:  rows,
        featured: rows.filter(d => d.tier === 'featured'),
        standard: rows.filter(d => d.tier !== 'featured'),
      });
    } catch (err) {
      console.error(err);
      res.status(500).json({ error: 'Ошибка сервера' });
    }
  },

  async getById(req, res) {
    try {
      const { rows } = await query(
        `SELECT d.*,
           array_agg(DISTINCT dc.category_slug) FILTER (WHERE dc.category_slug IS NOT NULL) AS category_slugs
         FROM doctors d
         LEFT JOIN doctor_categories dc ON dc.doctor_id = d.id
         WHERE d.id = $1
         GROUP BY d.id`,
        [req.params.id]
      );
      if (!rows.length) return res.status(404).json({ error: 'Врач не найден' });
      const doctor = rows[0];
      const { rows: reviews } = await query(
        'SELECT * FROM reviews WHERE doctor_id = $1 AND is_visible = TRUE ORDER BY created_at DESC',
        [doctor.id]
      );
      res.json({ doctor, reviews });
    } catch (err) {
      console.error(err);
      res.status(500).json({ error: 'Ошибка сервера' });
    }
  },

  async create(req, res) {
    try {
      const {
        name, specialization, degree, experience, photo_url, about, helps,
        diagnostics, experience_detail, education, price,
        category_slugs, tier, active_until
      } = req.body;

      if (!name || !specialization) {
        return res.status(400).json({ error: 'Имя и специализация обязательны' });
      }

      // Первая категория идёт в старое поле для совместимости
      const primarySlug = Array.isArray(category_slugs) ? category_slugs[0] : category_slugs;

      const { rows } = await query(
        `INSERT INTO doctors
           (name, specialization, degree, experience, photo_url, about, helps,
            diagnostics, experience_detail, education, price, category_slug, tier, active_until)
         VALUES ($1,$2,$3,$4,$5,$6,$7,$8,$9,$10,$11,$12,$13,$14) RETURNING *`,
        [name, specialization, degree || null, experience || null, photo_url || null,
         about || null, helps || null, diagnostics || null, experience_detail || null,
         education || null, price || null, primarySlug || null,
         tier || 'standard', active_until || null]
      );

      const doctor = rows[0];

      // Добавляем все категории в таблицу связей
      if (Array.isArray(category_slugs) && category_slugs.length) {
        for (const slug of category_slugs) {
          await query(
            `INSERT INTO doctor_categories (doctor_id, category_slug)
             VALUES ($1, $2) ON CONFLICT DO NOTHING`,
            [doctor.id, slug]
          );
        }
      }

      res.json({ doctor });
    } catch (err) {
      console.error(err);
      res.status(500).json({ error: 'Ошибка создания врача' });
    }
  },

  async update(req, res) {
    try {
      const {
        name, specialization, degree, experience, photo_url, about, helps,
        diagnostics, experience_detail, education, price,
        category_slugs, tier, active_until, is_active
      } = req.body;

      const primarySlug = Array.isArray(category_slugs) ? category_slugs[0] : category_slugs;

      const { rows } = await query(
        `UPDATE doctors SET
           name=$2, specialization=$3, degree=$4, experience=$5, photo_url=$6,
           about=$7, helps=$8, diagnostics=$9, experience_detail=$10, education=$11,
           price=$12, category_slug=$13, tier=$14, active_until=$15, is_active=$16,
           updated_at=NOW()
         WHERE id=$1 RETURNING *`,
        [req.params.id, name, specialization, degree, experience, photo_url,
         about, helps, diagnostics, experience_detail, education, price,
         primarySlug, tier || 'standard', active_until || null, is_active !== false]
      );

      // Обновляем категории — удаляем старые, вставляем новые
      if (Array.isArray(category_slugs)) {
        await query('DELETE FROM doctor_categories WHERE doctor_id = $1', [req.params.id]);
        for (const slug of category_slugs) {
          await query(
            `INSERT INTO doctor_categories (doctor_id, category_slug)
             VALUES ($1, $2) ON CONFLICT DO NOTHING`,
            [req.params.id, slug]
          );
        }
      }

      res.json({ doctor: rows[0] });
    } catch (err) {
      console.error(err);
      res.status(500).json({ error: 'Ошибка обновления' });
    }
  },

  async remove(req, res) {
    try {
      await query('UPDATE doctors SET is_active = FALSE WHERE id = $1', [req.params.id]);
      res.json({ success: true });
    } catch (err) {
      res.status(500).json({ error: 'Ошибка удаления' });
    }
  },
};
