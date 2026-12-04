import { Router } from 'express';
import rateLimit from 'express-rate-limit';
import { doctorsController }    from '../controllers/doctorsController.js';
import { articlesController }   from '../controllers/articlesController.js';
import { eventsController }     from '../controllers/eventsController.js';
import { leadsController }      from '../controllers/leadsController.js';
import { quizController }       from '../controllers/quizController.js';
import { adminController }      from '../controllers/adminController.js';
import { reviewsController }    from '../controllers/reviewsController.js';
import { productsController }   from '../controllers/productsController.js';
import { dictionaryController } from '../controllers/dictionaryController.js';
import { adminAuth }            from '../middleware/adminAuth.js';
import { professionsController } from '../controllers/professionsController.js';

import {
  validateLead, validateLeadStatus,
  validateDoctor, validateArticle, validateReview, validateProduct,
  validateEvent, validateEventSignup,
} from '../middleware/validate.js';

const router = Router();

// Отдельный лимит на запись на мероприятие (защита от спама формы)
const eventSignupLimiter = rateLimit({
  windowMs: 60 * 1000,
  max: 5,
  message: { error: 'Подождите перед следующей отправкой' },
});

// ── Public ────────────────────────────────────────────────────────
router.get('/doctors',           doctorsController.getAll);
router.get('/doctors/:id',       doctorsController.getById);

router.get('/articles',          articlesController.getAll);
router.get('/articles/:id',      articlesController.getById);

router.get('/events',            eventsController.getAll);
router.get('/events/:id',        eventsController.getById);
router.post('/events/:id/signup', eventSignupLimiter, validateEventSignup, eventsController.signup);

router.get('/reviews',           reviewsController.getPublic);
router.get('/reviews/:id',       reviewsController.getById);

router.get('/products',          productsController.getAll);

// Справочники (публичные — нужны квизу и фронту)
router.get('/dictionary/categories',       dictionaryController.getCategories);
router.get('/dictionary/life-stages',      dictionaryController.getLifeStages);
router.get('/dictionary/specializations',  dictionaryController.getSpecializations);
router.get('/dictionary/quiz-concerns',    dictionaryController.getQuizConcerns);
router.get('/dictionary/professions',      professionsController.getAll);
router.get('/dictionary/professions/:id',  professionsController.getById);

router.post('/leads',            validateLead, leadsController.create);
router.post('/quiz/match',       quizController.match);

// ── Admin auth ────────────────────────────────────────────────────
router.post('/admin/login',      adminController.login);

// ── Admin: Лиды ──────────────────────────────────────────────────
router.get('/admin/leads',                    adminAuth, leadsController.getAll);
router.patch('/admin/leads/:id/status',       adminAuth, validateLeadStatus, leadsController.updateStatus);

// ── Admin: Врачи ─────────────────────────────────────────────────
router.get('/admin/doctors',                  adminAuth, doctorsController.adminGetAll);
router.post('/admin/doctors',                 adminAuth, validateDoctor, doctorsController.create);
router.put('/admin/doctors/:id',              adminAuth, validateDoctor, doctorsController.update);
router.delete('/admin/doctors/:id',           adminAuth, doctorsController.remove);

// ── Admin: Статьи ────────────────────────────────────────────────
router.get('/admin/articles/:id/doctors',     adminAuth, articlesController.getDoctors);
router.post('/admin/articles',                adminAuth, validateArticle, articlesController.create);
router.put('/admin/articles/:id',             adminAuth, validateArticle, articlesController.update);
router.delete('/admin/articles/:id',          adminAuth, articlesController.remove);

// ── Admin: Отзывы ────────────────────────────────────────────────
router.get('/admin/reviews',                  adminAuth, reviewsController.getAll);
router.post('/admin/reviews',                 adminAuth, validateReview, reviewsController.create);
router.put('/admin/reviews/:id',              adminAuth, validateReview, reviewsController.update);
router.patch('/admin/reviews/:id/visibility', adminAuth, reviewsController.toggleVisibility);
router.delete('/admin/reviews/:id',           adminAuth, reviewsController.remove);

// ── Admin: Товары ────────────────────────────────────────────────
router.get('/admin/products',                 adminAuth, productsController.getAll);
router.post('/admin/products',                adminAuth, validateProduct, productsController.create);
router.put('/admin/products/:id',             adminAuth, validateProduct, productsController.update);
router.delete('/admin/products/:id',          adminAuth, productsController.remove);

// ── Admin: Справочники ───────────────────────────────────────────
router.post('/admin/dictionary/categories',       adminAuth, dictionaryController.createCategory);
router.delete('/admin/dictionary/categories/:id', adminAuth, dictionaryController.deleteCategory);
router.post('/admin/dictionary/specializations',   adminAuth, dictionaryController.createSpecialization);
router.delete('/admin/dictionary/specializations/:id', adminAuth, dictionaryController.deleteSpecialization);
router.post('/admin/dictionary/quiz-concerns',     adminAuth, dictionaryController.createQuizConcern);
router.delete('/admin/dictionary/quiz-concerns/:id',   adminAuth, dictionaryController.deleteQuizConcern);

// ── Admin: Профессии ─────────────────────────────────────────────
router.post('/admin/professions',              adminAuth, professionsController.create);
router.put('/admin/professions/:id/mappings',  adminAuth, professionsController.setMappings);
router.delete('/admin/professions/:id',        adminAuth, professionsController.remove);

// ── Admin: Мероприятия ───────────────────────────────────────────
router.get('/admin/events',                    adminAuth, eventsController.adminGetAll);
router.post('/admin/events',                   adminAuth, validateEvent, eventsController.create);
router.put('/admin/events/:id',                adminAuth, validateEvent, eventsController.update);
router.delete('/admin/events/:id',             adminAuth, eventsController.remove);

// ── Admin: Заявки на мероприятия ─────────────────────────────────
router.get('/admin/event-signups',              adminAuth, eventsController.getSignups);
router.patch('/admin/event-signups/:id/status', adminAuth, validateLeadStatus, eventsController.updateSignupStatus);

export default router;