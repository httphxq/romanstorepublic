import { query } from '../config/db.js';

/**
 * Новая логика квиза:
 * Вопрос 1: этап (life_stages: Планирую / Беременна / Мама / Другое)
 * Вопрос 2: что важно (quiz_concerns — динамические из БД)
 * Матчинг: doctor_life_stages + doctor_quiz_concerns + doctor_categories
 */

// Кнопки на /specialists.html — старая система, оставляем
const BUTTON_MAP = {
  planning:     ['gynecology','planning','reproductive_endocrinology','fertility_specialist','andrology'],
  pregnancy:    ['gynecology','pregnancy','doula','obstetrics'],
  recovery:     ['recovery','pelvic_floor','physiotherapy','osteopathy','plastic'],
  psychology:   ['psychology','sexology','postpartum_support'],
  nutrition:    ['nutrition','functional_medicine'],
  breastfeeding:['breastfeeding','lactation_consultant','pediatrics'],
  child:        ['pediatrics','pediatric_neurology','speech_therapy','child_sleep'],
  plastic:      ['plastic','recovery'],
  other:        [],
};

// Хелпер, чтобы не дублировать огромную SELECT-часть со склейками во всех запросах
const SELECT_DOCTOR_WITH_RELATIONS = `
  SELECT d.*,
    COALESCE(array_agg(DISTINCT c.slug) FILTER (WHERE c.slug IS NOT NULL), '{}') AS category_slugs,
    COALESCE(array_agg(DISTINCT c.name) FILTER (WHERE c.name IS NOT NULL), '{}') AS category_names,
    COALESCE(array_agg(DISTINCT ls.name) FILTER (WHERE ls.name IS NOT NULL), '{}') AS life_stage_names,
    COALESCE(array_agg(DISTINCT ls.id) FILTER (WHERE ls.id IS NOT NULL), '{}') AS life_stage_ids,
    COALESCE(array_agg(DISTINCT s.name) FILTER (WHERE s.name IS NOT NULL), '{}') AS specialization_names,
    COALESCE(array_agg(DISTINCT s.id) FILTER (WHERE s.id IS NOT NULL), '{}') AS specialization_ids,
    COALESCE(array_agg(DISTINCT qc.name) FILTER (WHERE qc.name IS NOT NULL), '{}') AS quiz_concern_names,
    COALESCE(array_agg(DISTINCT qc.id) FILTER (WHERE qc.id IS NOT NULL), '{}') AS quiz_concern_ids
  FROM doctors d
  LEFT JOIN doctor_categories dc ON dc.doctor_id = d.id
  LEFT JOIN categories c ON c.slug = dc.category_slug
  LEFT JOIN doctor_life_stages dls ON dls.doctor_id = d.id
  LEFT JOIN life_stages ls ON ls.id = dls.life_stage_id
  LEFT JOIN doctor_specializations ds ON ds.doctor_id = d.id
  LEFT JOIN specializations s ON s.id = ds.specialization_id
  LEFT JOIN doctor_quiz_concerns dqc ON dqc.doctor_id = d.id
  LEFT JOIN quiz_concerns qc ON qc.id = dqc.quiz_concern_id
`;

export const quizController = {
  async match(req, res) {
    try {
      const { stage, concerns, buttonCategory, lifeStageId, quizConcernIds } = req.body;

      // Режим 1: кнопка на /specialists (старая система)
      if (buttonCategory) {
        const cats = BUTTON_MAP[buttonCategory] || [];
        let rows;
        if (cats.length) {
          const ph = cats.map((_, i) => `$${i + 1}`).join(',');
          const { rows: r } = await query(`
            ${SELECT_DOCTOR_WITH_RELATIONS}
            WHERE d.is_active = TRUE
              AND (d.active_until IS NULL OR d.active_until >= CURRENT_DATE)
              AND (dc.category_slug IN (${ph}) OR d.category_slug IN (${ph}))
            GROUP BY d.id
            ORDER BY CASE WHEN d.tier='featured' THEN 0 ELSE 1 END, d.sort_order DESC
          `, cats);
          rows = r;
        } else {
          const { rows: r } = await query(`
            ${SELECT_DOCTOR_WITH_RELATIONS}
            WHERE d.is_active = TRUE AND (d.active_until IS NULL OR d.active_until >= CURRENT_DATE)
            GROUP BY d.id
            ORDER BY CASE WHEN d.tier='featured' THEN 0 ELSE 1 END, d.sort_order DESC
            LIMIT 50
          `);
          rows = r;
        }
        return res.json({
          featured: rows.filter(d => d.tier === 'featured'),
          standard: rows.filter(d => d.tier !== 'featured'),
          all: rows,
          matchedCategories: cats,
        });
      }

      // Режим 2: новый квиз — по lifeStageId + quizConcernIds
      if (lifeStageId || (req.body.stage && isNaN(req.body.stage) === false)) {
        // Подстраховка для названий полей
        const actualStageId = lifeStageId || req.body.stage;
        const concernIds = Array.isArray(quizConcernIds) ? quizConcernIds : (Array.isArray(concerns) ? concerns : []);

        let sql, params;

        if (concernIds.length) {
          sql = `
            ${SELECT_DOCTOR_WITH_RELATIONS}
            WHERE d.is_active = TRUE
              AND (d.active_until IS NULL OR d.active_until >= CURRENT_DATE)
              AND dls.life_stage_id = $1
              AND dqc.quiz_concern_id = ANY($2::int[])
            GROUP BY d.id
            ORDER BY CASE WHEN d.tier='featured' THEN 0 ELSE 1 END, d.sort_order DESC
          `;
          params = [actualStageId, concernIds];
        } else {
          sql = `
            ${SELECT_DOCTOR_WITH_RELATIONS}
            WHERE d.is_active = TRUE
              AND (d.active_until IS NULL OR d.active_until >= CURRENT_DATE)
              AND dls.life_stage_id = $1
            GROUP BY d.id
            ORDER BY CASE WHEN d.tier='featured' THEN 0 ELSE 1 END, d.sort_order DESC
          `;
          params = [actualStageId];
        }

        const { rows } = await query(sql, params);
        return res.json({
          featured: rows.filter(d => d.tier === 'featured'),
          standard: rows.filter(d => d.tier !== 'featured'),
          all: rows,
          matchedCategories: [],
        });
      }

      // Режим 3: старый квиз (stage + categories) — обратная совместимость
      const STAGE_MAP = {
        planning:   ['gynecology','reproductive_endocrinology','fertility_specialist','planning','andrology','genetics','endocrinology','nutrition','psychology'],
        pregnancy:  ['gynecology','pregnancy','doula','obstetrics','fetal_medicine','ultrasound','nutrition','psychology','physiotherapy','osteopathy','pelvic_floor'],
        motherhood: ['pediatrics','breastfeeding','lactation_consultant','child_sleep','nutrition','psychology','pelvic_floor','recovery','physiotherapy','postpartum_support'],
      };
      const CATEGORY_MAP = {
        health: ['gynecology','obstetrics','endocrinology','pediatrics','genetics'],
        doctor: ['gynecology','obstetrics','doula','fetal_medicine'],
        nutrition: ['nutrition','functional_medicine'],
        psychology: ['psychology','sexology','postpartum_support'],
        recovery: ['recovery','physiotherapy','osteopathy','pelvic_floor','plastic'],
        breastfeed: ['breastfeeding','lactation_consultant','pediatrics'],
        planning_eco: ['planning','reproductive_endocrinology','fertility_specialist','gynecology','andrology','genetics'],
      };

      const stageCats = STAGE_MAP[stage] || [];
      const userCats  = ((req.body.categories || concerns) || []).flatMap(c => CATEGORY_MAP[c] || []);
      const allCats   = [...new Set([...stageCats, ...userCats])];

      if (!allCats.length) {
        const { rows } = await query(`
          ${SELECT_DOCTOR_WITH_RELATIONS}
          WHERE d.is_active=TRUE AND (d.active_until IS NULL OR d.active_until>=CURRENT_DATE) 
          GROUP BY d.id
          ORDER BY CASE WHEN d.tier='featured' THEN 0 ELSE 1 END, d.sort_order DESC 
          LIMIT 50
        `);
        return res.json({ featured: rows.filter(d=>d.tier==='featured'), standard: rows.filter(d=>d.tier!=='featured'), all: rows, matchedCategories: [] });
      }

      const ph = allCats.map((_,i) => `$${i+1}`).join(',');
      const { rows } = await query(`
        ${SELECT_DOCTOR_WITH_RELATIONS}
        WHERE d.is_active=TRUE AND (d.active_until IS NULL OR d.active_until>=CURRENT_DATE)
          AND (dc.category_slug IN (${ph}) OR d.category_slug IN (${ph}))
        GROUP BY d.id
        ORDER BY CASE WHEN d.tier='featured' THEN 0 ELSE 1 END, d.sort_order DESC
      `, allCats);

      res.json({
        featured: rows.filter(d => d.tier === 'featured'),
        standard: rows.filter(d => d.tier !== 'featured'),
        all: rows,
        matchedCategories: allCats,
      });
    } catch (err) {
      console.error(err);
      res.status(500).json({ error: 'Ошибка подбора' });
    }
  },
};
