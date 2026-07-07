import { query } from '../config/db.js';

const SELECT_WITH_RELATIONS = `
  SELECT d.*,
    COALESCE(array_agg(DISTINCT c.slug) FILTER (WHERE c.slug IS NOT NULL), '{}') AS category_slugs,
    COALESCE(array_agg(DISTINCT c.name) FILTER (WHERE c.name IS NOT NULL), '{}') AS category_names,
    COALESCE(array_agg(DISTINCT ls.name) FILTER (WHERE ls.name IS NOT NULL), '{}') AS life_stage_names,
    COALESCE(array_agg(DISTINCT ls.id::text) FILTER (WHERE ls.id IS NOT NULL), '{}') AS life_stage_ids,
    COALESCE(array_agg(DISTINCT s.name) FILTER (WHERE s.name IS NOT NULL), '{}') AS specialization_names,
    COALESCE(array_agg(DISTINCT s.id::text) FILTER (WHERE s.id IS NOT NULL), '{}') AS specialization_ids,
    COALESCE(array_agg(DISTINCT qc.name) FILTER (WHERE qc.name IS NOT NULL), '{}') AS quiz_concern_names,
    COALESCE(array_agg(DISTINCT qc.id::text) FILTER (WHERE qc.id IS NOT NULL), '{}') AS quiz_concern_ids
  FROM doctors d
  LEFT JOIN doctor_life_stages dls ON dls.doctor_id = d.id
  LEFT JOIN life_stages ls ON ls.id = dls.life_stage_id
  LEFT JOIN doctor_specializations dsp ON dsp.doctor_id = d.id
  LEFT JOIN specializations s ON s.id = dsp.specialization_id
  LEFT JOIN specialization_categories sc ON sc.specialization_id = s.id
  LEFT JOIN categories c ON c.slug = sc.category_slug
  LEFT JOIN specialization_concerns scc ON scc.specialization_id = s.id
  LEFT JOIN quiz_concerns qc ON qc.id = scc.quiz_concern_id
`;

const ACTIVE_FILTER = `
  d.is_active = TRUE AND (d.active_until IS NULL OR d.active_until >= CURRENT_DATE)
`;

/**
 * Режим 1 (кнопка на /specialists): buttonCategory = slug категории →
 *   находим профессии, привязанные к этой категории (specialization_categories) →
 *   находим врачей с этими профессиями.
 * Режим 2 (квиз): quizConcernIds → находим профессии, привязанные к этим концернам
 *   (specialization_concerns) → находим врачей. lifeStageId — информационная метка,
 *   в матчинге не участвует (см. комментарий в schema.sql).
 * Режим 3 (все): все активные врачи.
 */
export const quizController = {
  async match(req, res) {
    try {
      const { buttonCategory, quizConcernIds } = req.body;

      // ── Режим 1: кнопка категории ──
      if (buttonCategory) {
        const { rows } = await query(`
          ${SELECT_WITH_RELATIONS}
          JOIN doctor_specializations dsp_match ON dsp_match.doctor_id = d.id
          JOIN specialization_categories sc_match
            ON sc_match.specialization_id = dsp_match.specialization_id
           AND sc_match.category_slug = $1
          WHERE ${ACTIVE_FILTER}
          GROUP BY d.id
          ORDER BY CASE WHEN d.tier='featured' THEN 0 ELSE 1 END, d.sort_order DESC
        `, [buttonCategory]);

        return res.json({
          featured: rows.filter(d => d.tier === 'featured'),
          standard: rows.filter(d => d.tier !== 'featured'),
          all: rows,
        });
      }

      // ── Режим 2: квиз — что важно ──
      const concernIds = Array.isArray(quizConcernIds) ? quizConcernIds.map(Number).filter(Boolean) : [];

      if (concernIds.length > 0) {
        const { rows } = await query(`
          ${SELECT_WITH_RELATIONS}
          JOIN doctor_specializations dsp_match ON dsp_match.doctor_id = d.id
          JOIN specialization_concerns scc_match
            ON scc_match.specialization_id = dsp_match.specialization_id
           AND scc_match.quiz_concern_id = ANY($1::int[])
          WHERE ${ACTIVE_FILTER}
          GROUP BY d.id
          ORDER BY CASE WHEN d.tier='featured' THEN 0 ELSE 1 END, d.sort_order DESC
        `, [concernIds]);

        return res.json({
          featured: rows.filter(d => d.tier === 'featured'),
          standard: rows.filter(d => d.tier !== 'featured'),
          all: rows,
        });
      }

      // ── Режим 3: все врачи ──
      const { rows } = await query(`
        ${SELECT_WITH_RELATIONS}
        WHERE ${ACTIVE_FILTER}
        GROUP BY d.id
        ORDER BY CASE WHEN d.tier='featured' THEN 0 ELSE 1 END, d.sort_order DESC
        LIMIT 100
      `);

      res.json({
        featured: rows.filter(d => d.tier === 'featured'),
        standard: rows.filter(d => d.tier !== 'featured'),
        all: rows,
      });
    } catch (err) {
      console.error(err);
      res.status(500).json({ error: 'Ошибка подбора' });
    }
  },
};
