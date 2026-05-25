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

const BOT_TOKEN = process.env.TELEGRAM_BOT_TOKEN;
const CHAT_ID   = process.env.TELEGRAM_CHAT_ID;

export async function sendTelegramMessage(text) {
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
  const method = { phone: '📞 Телефон', telegram: '✈️ Telegram', whatsapp: '💬 WhatsApp' };
  const type   = { book: '📅 Запись к врачу', question: '❓ Вопрос', feedback: '📝 Отзыв' };

  return `
🌸 <b>Новая заявка — ROMANSTORE ГИД</b>

<b>Тип:</b> ${type[lead.type] || lead.type}
<b>Имя:</b> ${[lead.first_name, lead.last_name].filter(Boolean).join(' ') || '—'}
<b>Контакт:</b> ${method[lead.contact_method] || lead.contact_method || '—'}: <code>${lead.contact}</code>
${lead.doctor_name ? `<b>Врач:</b> ${lead.doctor_name}` : ''}
${lead.question ? `<b>Вопрос:</b> ${lead.question}` : ''}
${lead.quiz_stage ? `<b>Этап (опросник):</b> ${lead.quiz_stage}` : ''}
  `.trim();
}
