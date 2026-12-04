/**
 * Telegram-уведомления
 *
 * Как подключить:
 * 1. Откройте Telegram и найдите @BotFather
 * 2. Напишите /newbot → придумайте имя → получите токен вида 7123456789:AAFxxx...
 * 3. Напишите вашему боту хотя бы одно сообщение (иначе он не сможет вам писать)
 * 4. Узнайте ваш chat_id: перейдите на https://api.telegram.org/bot<ВАШ_ТОКЕН>/getUpdates
 *    Найдите в ответе: "chat":{"id":123456789} — это и есть ваш TELEGRAM_CHAT_ID
 * 5. Вставьте оба значения в файл .env
 */

/**
 * Экранирует текст для parse_mode: 'HTML'. Любые данные от пользователя
 * (имя, вопрос, контакт) обязательно прогонять через эту функцию: иначе
 * символ «<» в заявке ломает разметку и Telegram отклоняет сообщение (400).
 */
export function escapeTelegramHtml(value) {
  return String(value ?? '')
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;');
}

export async function sendTelegramMessage(text) {
  // Читаем переменные при вызове, а не при импорте модуля: так не зависим
  // от того, успел ли dotenv.config() отработать раньше.
  const BOT_TOKEN = process.env.TELEGRAM_BOT_TOKEN;
  const CHAT_ID   = process.env.TELEGRAM_CHAT_ID;

  if (!BOT_TOKEN || !CHAT_ID) {
    console.log('[Telegram] Не настроен — сообщение не отправлено');
    return;
  }
  try {
    const url = `https://api.telegram.org/bot${BOT_TOKEN}/sendMessage`;
    const res = await fetch(url, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        chat_id: CHAT_ID,
        text,
        parse_mode: 'HTML',
      }),
    });
    if (!res.ok) {
      const err = await res.json();
      console.error('[Telegram] Ошибка:', err.description);
    }
  } catch (err) {
    console.error('[Telegram] Не удалось отправить:', err.message);
  }
}

export function formatLeadMessage(lead) {
  const e = escapeTelegramHtml;
  const method = { phone: '📞 Телефон', telegram: '✈️ Telegram', whatsapp: '💬 WhatsApp' };
  const type   = { book: '📅 Запись к врачу', question: '❓ Вопрос', feedback: '📝 Отзыв' };

  return `
🌸 <b>Новая заявка — ROMANSTORE ГИД</b>

<b>Тип:</b> ${e(type[lead.type] || lead.type)}
<b>Имя:</b> ${e([lead.first_name, lead.last_name].filter(Boolean).join(' ') || '—')}
<b>Контакт:</b> ${e(method[lead.contact_method] || lead.contact_method || '—')}: <code>${e(lead.contact)}</code>
${lead.doctor_name ? `<b>Врач:</b> ${e(lead.doctor_name)}` : ''}
${lead.question ? `<b>Вопрос:</b> ${e(lead.question)}` : ''}
${lead.quiz_stage ? `<b>Этап (опросник):</b> ${e(lead.quiz_stage)}` : ''}
  `.trim();
}
