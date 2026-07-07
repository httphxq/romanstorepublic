import { query } from '../config/db.js';

/**
 * quizController — весь хардкод убран.
 * Матчинг идёт через slug_mappings которая накапливается при добавлении врачей.
 *
 * Режим 1 (кнопка на /specialists): buttonCategory = slug → ищем врачей с этим slug
 * Режим 2 (квиз): lifeStageId + quizConcernIds → ищем slugs у которых есть эти данные → ищем врачей
 * Режим 3 (все): возвращаем всех активных врачей
 */

export const quizController = {
  async match(req, res) {
    try {
      const { buttonCategory, lifeStageId, quizConcernIds } = req.body;

      // ── Режим 1: кнопка на странице специалистов ─────────────────
      // buttonCategory = slug (например "nutritiolog", "gynecology")
      if (buttonCategory) {
        const { rows } = await query(`
          SELECT DISTINCT d.*,
            COALESCE(array_agg(DISTINCT ds2.slug) FILTER (WHERE ds2.slug IS NOT NULL), '{}') AS slugs,
            COALESCE(array_agg(DISTINCT c.slug) FILTER (WHERE c.slug IS NOT NULL), '{}') AS category_slugs,
            COALESCE(array_agg(DISTINCT c.name) FILTER (WHERE c.name IS NOT NULL), '{}') AS category_names,
            COALESCE(array_agg(DISTINCT ls.name) FILTER (WHERE ls.name IS NOT NULL), '{}') AS life_stage_names,
            COALESCE(array_agg(DISTINCT ls.id::text) FILTER (WHERE ls.id IS NOT NULL), '{}') AS life_stage_ids,
            COALESCE(array_agg(DISTINCT s.name) FILTER (WHERE s.name IS NOT NULL), '{}') AS specialization_names,
            COALESCE(array_agg(DISTINCT s.id::text) FILTER (WHERE s.id IS NOT NULL), '{}') AS specialization_ids,
            COALESCE(array_agg(DISTINCT qc.name) FILTER (WHERE qc.name IS NOT NULL), '{}') AS quiz_concern_names,
            COALESCE(array_agg(DISTINCT qc.id::text) FILTER (WHERE qc.id IS NOT NULL), '{}') AS quiz_concern_ids
          FROM doctors d
          JOIN doctor_slugs ds ON ds.doctor_id = d.id AND ds.slug = $1
          LEFT JOIN doctor_slugs ds2 ON ds2.doctor_id = d.id
          LEFT JOIN doctor_categories dc ON dc.doctor_id = d.id
          LEFT JOIN categories c ON c.slug = dc.category_slug
          LEFT JOIN doctor_life_stages dls ON dls.doctor_id = d.id
          LEFT JOIN life_stages ls ON ls.id = dls.life_stage_id
          LEFT JOIN doctor_specializations dsp ON dsp.doctor_id = d.id
          LEFT JOIN specializations s ON s.id = dsp.specialization_id
          LEFT JOIN doctor_quiz_concerns dqc ON dqc.doctor_id = d.id
          LEFT JOIN quiz_concerns qc ON qc.id = dqc.quiz_concern_id
          WHERE d.is_active = TRUE
            AND (d.active_until IS NULL OR d.active_until >= CURRENT_DATE)
          GROUP BY d.id
          ORDER BY CASE WHEN d.tier='featured' THEN 0 ELSE 1 END, d.sort_order DESC
        `, [buttonCategory]);

        return res.json({
          featured: rows.filter(d => d.tier === 'featured'),
          standard: rows.filter(d => d.tier !== 'featured'),
          all: rows,
        });
      }

      // ── Режим 2: квиз — этап + что важно ────────────────────────
      if (lifeStageId) {
        const concernIds = Array.isArray(quizConcernIds) ? quizConcernIds.map(Number).filter(Boolean) : [];

        // Шаг 1: находим slugs у которых есть нужный этап (и нужные quiz_concerns если выбраны)
        let slugsQuery, slugsParams;

        if (concernIds.length > 0) {
          // Нужен этап И хотя бы один из выбранных вариантов квиза
          slugsQuery = `
            SELECT DISTINCT sm.slug
            FROM slug_mappings sm
            JOIN slug_life_stages sls ON sls.slug = sm.slug AND sls.life_stage_id = $1
            JOIN slug_quiz_concerns sqc ON sqc.slug = sm.slug AND sqc.quiz_concern_id = ANY($2::int[])
          `;
          slugsParams = [lifeStageId, concernIds];
        } else {
          // Только этап
          slugsQuery = `
            SELECT DISTINCT sm.slug
            FROM slug_mappings sm
            JOIN slug_life_stages sls ON sls.slug = sm.slug AND sls.life_stage_id = $1
          `;
          slugsParams = [lifeStageId];
        }

        const { rows: slugRows } = await query(slugsQuery, slugsParams);
        const matchedSlugs = slugRows.map(r => r.slug);

        if (!matchedSlugs.length) {
          return res.json({ featured: [], standard: [], all: [], matchedSlugs: [] });
        }

        // Шаг 2: находим врачей у которых есть хотя бы один из найденных slugs
        const { rows } = await query(`
          SELECT d.*,
            COALESCE(array_agg(DISTINCT ds.slug) FILTER (WHERE ds.slug IS NOT NULL), '{}') AS slugs,
            COALESCE(array_agg(DISTINCT c.slug) FILTER (WHERE c.slug IS NOT NULL), '{}') AS category_slugs,
            COALESCE(array_agg(DISTINCT c.name) FILTER (WHERE c.name IS NOT NULL), '{}') AS category_names,
            COALESCE(array_agg(DISTINCT ls.name) FILTER (WHERE ls.name IS NOT NULL), '{}') AS life_stage_names,
            COALESCE(array_agg(DISTINCT ls.id::text) FILTER (WHERE ls.id IS NOT NULL), '{}') AS life_stage_ids,
            COALESCE(array_agg(DISTINCT s.name) FILTER (WHERE s.name IS NOT NULL), '{}') AS specialization_names,
            COALESCE(array_agg(DISTINCT s.id::text) FILTER (WHERE s.id IS NOT NULL), '{}') AS specialization_ids,
            COALESCE(array_agg(DISTINCT qc.name) FILTER (WHERE qc.name IS NOT NULL), '{}') AS quiz_concern_names,
            COALESCE(array_agg(DISTINCT qc.id::text) FILTER (WHERE qc.id IS NOT NULL), '{}') AS quiz_concern_ids
          FROM doctors d
          JOIN doctor_slugs ds_match ON ds_match.doctor_id = d.id AND ds_match.slug = ANY($1::text[])
          LEFT JOIN doctor_slugs ds ON ds.doctor_id = d.id
          LEFT JOIN doctor_categories dc ON dc.doctor_id = d.id
          LEFT JOIN categories c ON c.slug = dc.category_slug
          LEFT JOIN doctor_life_stages dls ON dls.doctor_id = d.id
          LEFT JOIN life_stages ls ON ls.id = dls.life_stage_id
          LEFT JOIN doctor_specializations dsp ON dsp.doctor_id = d.id
          LEFT JOIN specializations s ON s.id = dsp.specialization_id
          LEFT JOIN doctor_quiz_concerns dqc ON dqc.doctor_id = d.id
          LEFT JOIN quiz_concerns qc ON qc.id = dqc.quiz_concern_id
          WHERE d.is_active = TRUE
            AND (d.active_until IS NULL OR d.active_until >= CURRENT_DATE)
          GROUP BY d.id
          ORDER BY CASE WHEN d.tier='featured' THEN 0 ELSE 1 END, d.sort_order DESC
        `, [matchedSlugs]);

        return res.json({
          featured: rows.filter(d => d.tier === 'featured'),
          standard: rows.filter(d => d.tier !== 'featured'),
          all: rows,
          matchedSlugs,
        });
      }

      // ── Режим 3: все врачи (нет параметров) ─────────────────────
      const { rows } = await query(`
        SELECT d.*,
          COALESCE(array_agg(DISTINCT ds.slug) FILTER (WHERE ds.slug IS NOT NULL), '{}') AS slugs,
          COALESCE(array_agg(DISTINCT c.slug) FILTER (WHERE c.slug IS NOT NULL), '{}') AS category_slugs,
          COALESCE(array_agg(DISTINCT c.name) FILTER (WHERE c.name IS NOT NULL), '{}') AS category_names,
          COALESCE(array_agg(DISTINCT ls.name) FILTER (WHERE ls.name IS NOT NULL), '{}') AS life_stage_names,
          COALESCE(array_agg(DISTINCT s.name) FILTER (WHERE s.name IS NOT NULL), '{}') AS specialization_names,
          COALESCE(array_agg(DISTINCT qc.name) FILTER (WHERE qc.name IS NOT NULL), '{}') AS quiz_concern_names
        FROM doctors d
        LEFT JOIN doctor_slugs ds ON ds.doctor_id = d.id
        LEFT JOIN doctor_categories dc ON dc.doctor_id = d.id
        LEFT JOIN categories c ON c.slug = dc.category_slug
        LEFT JOIN doctor_life_stages dls ON dls.doctor_id = d.id
        LEFT JOIN life_stages ls ON ls.id = dls.life_stage_id
        LEFT JOIN doctor_specializations dsp ON dsp.doctor_id = d.id
        LEFT JOIN specializations s ON s.id = dsp.specialization_id
        LEFT JOIN doctor_quiz_concerns dqc ON dqc.doctor_id = d.id
        LEFT JOIN quiz_concerns qc ON qc.id = dqc.quiz_concern_id
        WHERE d.is_active = TRUE
          AND (d.active_until IS NULL OR d.active_until >= CURRENT_DATE)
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
