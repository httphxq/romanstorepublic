/**
 * Экранирует строку для безопасной вставки в HTML (innerHTML / атрибуты).
 * Оборачивайте в escapeHtml все значения из API, которые попадают в шаблонную строку.
 */
export function escapeHtml(value) {
  return String(value ?? '').replace(/[&<>"']/g, (ch) => ({
    '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;',
  }[ch]));
}
