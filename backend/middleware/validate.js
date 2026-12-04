const ALLOWED_CONTACT_METHODS = ['phone', 'telegram', 'whatsapp'];
const ALLOWED_LEAD_TYPES      = ['book', 'question', 'feedback'];
const ALLOWED_LEAD_STATUSES   = ['new', 'processed', 'closed'];
const ALLOWED_TIERS           = ['featured', 'standard'];

function err(res, message, field = null) {
  return res.status(400).json({ error: message, field });
}

function isOptString(v, max) {
  return v === undefined || v === null || v === '' || (typeof v === 'string' && v.length <= max);
}

export function validateLead(req, res, next) {
  const {
    firstName, lastName, contact, contactMethod, type, question,
    doctorId, doctorName, quizStage, quizCategories,
  } = req.body;

  if (!contact || typeof contact !== 'string' || contact.trim().length < 3) {
    return err(res, 'Контакт обязателен (минимум 3 символа)', 'contact');
  }
  if (contact.length > 200) {
    return err(res, 'Контакт слишком длинный', 'contact');
  }
  if (!isOptString(firstName, 100)) {
    return err(res, 'Имя слишком длинное', 'firstName');
  }
  if (!isOptString(lastName, 100)) {
    return err(res, 'Фамилия слишком длинная', 'lastName');
  }
  if (!isOptString(doctorName, 200)) {
    return err(res, 'Некорректное имя врача', 'doctorName');
  }
  if (!isOptString(quizStage, 50)) {
    return err(res, 'Некорректный этап', 'quizStage');
  }
  if (doctorId !== undefined && doctorId !== null && doctorId !== '') {
    const n = Number(doctorId);
    if (!Number.isInteger(n) || n <= 0) {
      return err(res, 'Некорректный id врача', 'doctorId');
    }
  }
  if (quizCategories !== undefined && quizCategories !== null) {
    const ok = Array.isArray(quizCategories)
      && quizCategories.length <= 20
      && quizCategories.every(c => typeof c === 'string' && c.length <= 100);
    if (!ok) return err(res, 'Некорректные категории опросника', 'quizCategories');
  }
  if (contactMethod && !ALLOWED_CONTACT_METHODS.includes(contactMethod)) {
    return err(res, 'Недопустимый способ связи', 'contactMethod');
  }
  if (type && !ALLOWED_LEAD_TYPES.includes(type)) {
    return err(res, 'Недопустимый тип заявки', 'type');
  }
  if (question !== undefined && question !== null && question !== '') {
    if (typeof question !== 'string' || question.length > 1000) {
      return err(res, 'Вопрос слишком длинный (максимум 1000 символов)', 'question');
    }
  }
  next();
}

export function validateLeadStatus(req, res, next) {
  const { status } = req.body;
  if (!status || !ALLOWED_LEAD_STATUSES.includes(status)) {
    return err(res, `Статус должен быть одним из: ${ALLOWED_LEAD_STATUSES.join(', ')}`, 'status');
  }
  next();
}

export function validateDoctor(req, res, next) {
  const { name, specialization, tier } = req.body;

  if (!name || typeof name !== 'string' || name.trim().length < 2) {
    return err(res, 'Имя врача обязательно', 'name');
  }
  if (name.length > 200) {
    return err(res, 'Имя слишком длинное', 'name');
  }
  if (!specialization || typeof specialization !== 'string') {
    return err(res, 'Специализация обязательна', 'specialization');
  }
  if (tier && !ALLOWED_TIERS.includes(tier)) {
    return err(res, `Тир должен быть: ${ALLOWED_TIERS.join(' или ')}`, 'tier');
  }
  next();
}

export function validateArticle(req, res, next) {
  const { title } = req.body;
  if (!title || typeof title !== 'string' || title.trim().length < 3) {
    return err(res, 'Заголовок статьи обязателен', 'title');
  }
  if (title.length > 300) {
    return err(res, 'Заголовок слишком длинный', 'title');
  }
  next();
}

export function validateReview(req, res, next) {
  const { author_name, text, rating } = req.body;
  if (!author_name || typeof author_name !== 'string' || author_name.trim().length < 1) {
    return err(res, 'Имя автора обязательно', 'author_name');
  }
  if (!text || typeof text !== 'string' || text.trim().length < 5) {
    return err(res, 'Текст отзыва обязателен', 'text');
  }
  if (text.length > 5000) {
    return err(res, 'Текст слишком длинный (максимум 5000 символов)', 'text');
  }
  if (rating !== undefined) {
    const r = parseFloat(rating);
    if (isNaN(r) || r < 1 || r > 5) {
      return err(res, 'Рейтинг должен быть от 1 до 5', 'rating');
    }
  }
  next();
}

export function validateProduct(req, res, next) {
  const { name, price, image_url, shop_url, category, description } = req.body;

  if (!name || typeof name !== 'string' || name.trim().length < 2) {
    return err(res, 'Название товара обязательно', 'name');
  }
  if (name.length > 200) {
    return err(res, 'Название слишком длинное', 'name');
  }

  // Цена хранится как строка (VARCHAR(50)) — в админке её вводят в свободной
  // форме: «890 ₽», «от 1 490 ₽». Поэтому проверяем только непустоту и длину.
  const priceStr = (typeof price === 'number' ? String(price) : price);
  if (typeof priceStr !== 'string' || priceStr.trim().length === 0) {
    return err(res, 'Цена обязательна', 'price');
  }
  if (priceStr.trim().length > 50) {
    return err(res, 'Цена слишком длинная (максимум 50 символов)', 'price');
  }

  if (description && description.length > 2000) {
    return err(res, 'Описание слишком длинное', 'description');
  }
  if (image_url && (typeof image_url !== 'string' || image_url.length > 500)) {
    return err(res, 'Некорректная ссылка на изображение', 'image_url');
  }
  if (shop_url && (typeof shop_url !== 'string' || shop_url.length > 500)) {
    return err(res, 'Некорректная ссылка на магазин', 'shop_url');
  }
  if (category && (typeof category !== 'string' || category.length > 100)) {
    return err(res, 'Некорректная категория', 'category');
  }
  next();
}

export function validateEvent(req, res, next) {
  const { title, event_date } = req.body;
  if (!title || typeof title !== 'string' || title.trim().length < 3) {
    return err(res, 'Заголовок мероприятия обязателен', 'title');
  }
  if (title.length > 300) {
    return err(res, 'Заголовок слишком длинный', 'title');
  }
  if (event_date && isNaN(Date.parse(event_date))) {
    return err(res, 'Некорректная дата мероприятия', 'event_date');
  }
  next();
}

export function validateEventSignup(req, res, next) {
  const { fullName, contactMethod, contact } = req.body;

  if (!fullName || typeof fullName !== 'string' || fullName.trim().length < 2) {
    return err(res, 'ФИО обязательно', 'fullName');
  }
  if (fullName.length > 200) {
    return err(res, 'ФИО слишком длинное', 'fullName');
  }
  if (!contactMethod || !ALLOWED_CONTACT_METHODS.includes(contactMethod)) {
    return err(res, 'Выберите способ связи', 'contactMethod');
  }
  if (!contact || typeof contact !== 'string' || contact.trim().length < 3) {
    return err(res, 'Контакт обязателен (минимум 3 символа)', 'contact');
  }
  if (contact.length > 200) {
    return err(res, 'Контакт слишком длинный', 'contact');
  }
  next();
}