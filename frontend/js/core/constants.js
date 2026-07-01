/**
 * constants.js — все магические строки и числа в одном месте
 */

// Типы заявок
export const LEAD_TYPES = {
  BOOK:     'book',
  QUESTION: 'question',
  FEEDBACK: 'feedback',
};

// Способы связи
export const CONTACT_METHODS = {
  PHONE:    'phone',
  TELEGRAM: 'telegram',
  WHATSAPP: 'whatsapp',
};

// Статусы заявок
export const LEAD_STATUS = {
  NEW:       'new',
  PROCESSED: 'processed',
  CLOSED:    'closed',
};

// Таймауты (мс)
export const TIMEOUTS = {
  MODAL_CLOSE_AFTER_SUCCESS: 3500,
  TOAST_DEFAULT:  3500,
  TOAST_ERROR:    4500,
};

// Лимиты
export const LIMITS = {
  MAX_QUESTION_LENGTH: 500,
  MAX_NAME_LENGTH:     100,
};

// Тиры врачей
export const DOCTOR_TIERS = {
  FEATURED: 'featured',
  STANDARD: 'standard',
};
