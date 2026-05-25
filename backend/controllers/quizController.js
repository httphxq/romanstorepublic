import { query } from '../config/db.js';

/**
 * ЛОГИКА ПОДБОРА ВРАЧЕЙ
 *
 * Принцип: Stage = широкое ядро, Concern = расширяет выдачу.
 * Featured-врачи всегда наверху (монетизация).
 * Матчинг идёт по таблице doctor_categories (многие ко многим).
 *
 * ── Этапы (вопрос 1) ──────────────────────────────────────────
 * planning   → планирование беременности / ЭКО
 * pregnancy  → беременность и роды
 * motherhood → материнство / после родов
 *
 * ── Что важно сейчас (вопрос 2) ──────────────────────────────
 * health       → здоровье / обследование
 * doctor       → найти врача / наблюдение
 * nutrition    → питание и витамины
 * psychology   → психологическое состояние
 * recovery     → восстановление после родов
 * breastfeed   → грудное вскармливание
 * planning_eco → планирование / ЭКО
 *
 * ── Кнопки на /specialists.html ───────────────────────────────
 * planning | pregnancy | recovery | psychology |
 * nutrition | breastfeeding | child | plastic | other
 */

// ── Этап → широкий пул категорий ─────────────────────────────
const STAGE_MAP = {
  planning: [
    'gynecology',
    'reproductive_endocrinology',
    'fertility_specialist',
    'planning',
    'andrology',
    'genetics',
    'endocrinology',
    'nutrition',
    'psychology',
    'sexology',
    'hematology',
    'functional_medicine',
  ],
  pregnancy: [
    'gynecology',
    'pregnancy',
    'doula',
    'obstetrics',
    'fetal_medicine',
    'ultrasound',
    'nutrition',
    'psychology',
    'endocrinology',
    'physiotherapy',
    'osteopathy',
    'pelvic_floor',
    'lactation_prep',
    'childbirth_education',
  ],
  motherhood: [
    'pediatrics',
    'breastfeeding',
    'lactation_consultant',
    'child_sleep',
    'nutrition',
    'psychology',
    'pelvic_floor',
    'recovery',
    'physiotherapy',
    'osteopathy',
    'postpartum_support',
    'speech_therapy',
    'pediatric_neurology',
  ],
};

// ── Ответ вопроса 2 → дополнительные категории ───────────────
const CATEGORY_MAP = {
  health: [
    'gynecology',
    'obstetrics',
    'endocrinology',
    'pediatrics',
    'genetics',
  ],
  doctor: [
    'gynecology',
    'obstetrics',
    'doula',
    'fetal_medicine',
  ],
  nutrition: [
    'nutrition',
    'functional_medicine',
  ],
  psychology: [
    'psychology',
    'sexology',
    'postpartum_support',
  ],
  recovery: [
    'recovery',
    'physiotherapy',
    'osteopathy',
    'pelvic_floor',
    'plastic',
  ],
  breastfeed: [
    'breastfeeding',
    'lactation_consultant',
    'pediatrics',
  ],
  planning_eco: [
    'planning',
    'reproductive_endocrinology',
    'fertility_specialist',
    'gynecology',
    'andrology',
    'genetics',
  ],
};

// ── Кнопки-категории на /specialists.html ─────────────────────
const BUTTON_MAP = {
  planning: [
    'gynecology',
    'planning',
    'reproductive_endocrinology',
    'fertility_specialist',
    'andrology',
  ],
  pregnancy: [
    'gynecology',
    'pregnancy',
    'doula',
    'obstetrics',
  ],
  recovery: [
    'recovery',
    'pelvic_floor',
    'physiotherapy',
    'osteopathy',
    'plastic',
  ],
  psychology: [
    'psychology',
    'sexology',
    'postpartum_support',
  ],
  nutrition: [
    'nutrition',
    'functional_medicine',
  ],
  breastfeeding: [
    'breastfeeding',
    'lactation_consultant',
    'pediatrics',
  ],
  child: [
    'pediatrics',
    'pediatric_neurology',
    'speech_therapy',
    'child_sleep',
  ],
  plastic: [
    'plastic',
    'recovery',
  ],
  other: [], // все активные врачи
};

export const quizController = {
  async match(req, res) {
    try {
      const { stage, categories, buttonCategory } = req.body;

      let allCats = [];

      if (buttonCategory) {
        // Режим 1: кнопка-категория на /specialists
        allCats = BUTTON_MAP[buttonCategory] || [];
      } else {
        // Режим 2: опросник — объединяем этап + ответы вопроса 2
        const stageCats = STAGE_MAP[stage] || [];
        const userCats  = (categories || []).flatMap(c => CATEGORY_MAP[c] || []);
        allCats = [...new Set([...stageCats, ...userCats])];
      }

      let sql, params;

      if (allCats.length) {
        // Каждый параметр один раз — без дублирования
        const ph = allCats.map((_, i) => `$${i + 1}`).join(',');

                sql = `
                  SELECT d.*,
                    array_agg(DISTINCT dc2.category_slug)
                      FILTER (WHERE dc2.category_slug IS NOT NULL) AS category_slugs
                  FROM doctors d
                  LEFT JOIN doctor_categories dc  ON dc.doctor_id  = d.id
                  LEFT JOIN doctor_categories dc2 ON dc2.doctor_id = d.id
                  WHERE d.is_active = TRUE
                    AND (d.active_until IS NULL OR d.active_until >= CURRENT_DATE)
                    AND (
                      dc.category_slug IN (${ph})
                      OR d.category_slug IN (${ph})
                    )
                  GROUP BY d.id
                  ORDER BY
                    CASE WHEN d.tier = 'featured' THEN 0 ELSE 1 END,
                    d.sort_order DESC,
                    d.created_at DESC
                `;

        params = allCats;
      } else {
        // other — все активные врачи
        sql = `
          SELECT * FROM doctors
          WHERE is_active = TRUE
            AND (active_until IS NULL OR active_until >= CURRENT_DATE)
          ORDER BY
            CASE WHEN tier = 'featured' THEN 0 ELSE 1 END,
            sort_order DESC,
            created_at DESC
          LIMIT 50
        `;
        params = [];
      }

      const { rows } = await query(sql, params);

      res.json({
        featured:          rows.filter(d => d.tier === 'featured'),
        standard:          rows.filter(d => d.tier !== 'featured'),
        all:               rows,
        matchedCategories: allCats,
      });
    } catch (err) {
      console.error(err);
      res.status(500).json({ error: 'Ошибка подбора' });
    }
  },
};
