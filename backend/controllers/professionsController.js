import { query } from '../config/db.js';

/**
 * professionsController — управление связями профессия → категории и профессия → квиз-концерны.
 * Именно эта настройка определяет, каких врачей найдёт пользователь по кнопке категории
 * или по ответам квиза (см. quizController).
 */

const SELECT_WITH_RELATIONS = `
  SELECT s.*,
    COALESCE(array_agg(DISTINCT c.slug) FILTER (WHERE c.slug IS NOT NULL), '{}') AS category_slugs,
    COALESCE(array_agg(DISTINCT c.name) FILTER (WHERE c.name IS NOT NULL), '{}') AS category_names,
    COALESCE(array_agg(DISTINCT qc.id::text) FILTER (WHERE qc.id IS NOT NULL), '{}') AS quiz_concern_ids,
    COALESCE(array_agg(DISTINCT qc.name) FILTER (WHERE qc.name IS NOT NULL), '{}') AS quiz_concern_names
  FROM specializations s
  LEFT JOIN specialization_categories sc ON sc.specialization_id = s.id
  LEFT JOIN categories c ON c.slug = sc.category_slug
  LEFT JOIN specialization_concerns scc ON scc.specialization_id = s.id
  LEFT JOIN quiz_concerns qc ON qc.id = scc.quiz_concern_id
`;

export const professionsController = {

  async getAll(req, res) {
    try {
      const { rows } = await query(`${SELECT_WITH_RELATIONS} GROUP BY s.id ORDER BY s.sort_order, s.name`);
      res.json({ specializations: rows });
    } catch (err) {
      console.error(err);
      res.status(500).json({ error: 'Ошибка сервера при получении профессий' });
    }
  },

  async getById(req, res) {
    try {
      const { rows } = await query(`${SELECT_WITH_RELATIONS} WHERE s.id = $1 GROUP BY s.id`, [req.params.id]);
      if (!rows.length) return res.status(404).json({ error: 'Профессия не найдена' });
      res.json({ specialization: rows[0] });
    } catch (err) {
      console.error(err);
      res.status(500).json({ error: 'Ошибка сервера' });
    }
  },

  async create(req, res) {
    try {
      const { name } = req.body;
      if (!name?.trim()) return res.status(400).json({ error: 'Название обязательно' });
      const { rows } = await query(
        'INSERT INTO specializations (name) VALUES ($1) ON CONFLICT (name) DO UPDATE SET name=EXCLUDED.name RETURNING *',
        [name.trim()]
      );
      res.json({ specialization: rows[0] });
    } catch (err) {
      console.error(err);
      res.status(500).json({ error: 'Ошибка создания профессии' });
    }
  },

  // Главный метод: сохраняем какие категории и квиз-концерны относятся к профессии.
  // Полностью перезаписывает связи (не накапливает), в отличие от старой slug-логики.
  async setMappings(req, res) {
    try {
      const id = req.params.id;
      const { category_slugs, quiz_concern_ids } = req.body;

      if (Array.isArray(category_slugs)) {
        await query('DELETE FROM specialization_categories WHERE specialization_id = $1', [id]);
        for (const slug of category_slugs) {
          if (!slug) continue;
          await query(
            'INSERT INTO specialization_categories (specialization_id, category_slug) VALUES ($1, $2) ON CONFLICT DO NOTHING',
            [id, slug]
          );
        }
      }

      if (Array.isArray(quiz_concern_ids)) {
        await query('DELETE FROM specialization_concerns WHERE specialization_id = $1', [id]);
        for (const concernId of quiz_concern_ids) {
          if (!concernId) continue;
          await query(
            'INSERT INTO specialization_concerns (specialization_id, quiz_concern_id) VALUES ($1, $2) ON CONFLICT DO NOTHING',
            [id, concernId]
          );
        }
      }

      const { rows } = await query(`${SELECT_WITH_RELATIONS} WHERE s.id = $1 GROUP BY s.id`, [id]);
      if (!rows.length) return res.status(404).json({ error: 'Профессия не найдена' });
      res.json({ specialization: rows[0] });
    } catch (err) {
      console.error(err);
      res.status(500).json({ error: 'Ошибка сохранения связей профессии' });
    }
  },

  async remove(req, res) {
    try {
      await query('DELETE FROM specializations WHERE id = $1', [req.params.id]);
      res.json({ success: true });
    } catch (err) {
      console.error(err);
      res.status(500).json({ error: 'Ошибка удаления профессии' });
    }
  },
};
