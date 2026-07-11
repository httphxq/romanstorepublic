import { api } from '../core/Api.js';
import { toast } from '../components/Toast.js';
import { FadeInObserver } from '../components/FadeInObserver.js';

function formatDate(dateStr) {
  if (!dateStr) return '';
  return new Date(dateStr).toLocaleDateString('ru', { day: 'numeric', month: 'long', year: 'numeric', hour: '2-digit', minute: '2-digit' });
}

async function init() {
  const params = new URLSearchParams(window.location.search);
  const id = params.get('id');

  const titleEl = document.getElementById('event-title');

  if (!id) {
    if (titleEl) titleEl.textContent = 'Мероприятие не найдено';
    return;
  }

  let event = null;

  try {
    const data = await api.getEventById(id);
    event = data?.event || null;
  } catch (e) {
    console.error('Ошибка загрузки мероприятия:', e.message);
  }

  if (!event) {
    if (titleEl) titleEl.textContent = 'Мероприятие не найдено';
    return;
  }

  document.title = event.title + ' — ROMANSTORE ГИД';

  const img = document.getElementById('event-img');
  if (img) {
    if (event.image_url) {
      img.src = event.image_url;
    } else {
      img.style.background = 'linear-gradient(135deg, #C4A882, #8B6F5E)';
    }
  }

  const tagEl = document.getElementById('event-tag');
  if (tagEl) tagEl.textContent = event.is_past ? 'Репортаж' : (event.tag || 'Мероприятие');

  if (titleEl) titleEl.textContent = event.title || '';

  const subtitleEl = document.getElementById('event-subtitle');
  if (subtitleEl) subtitleEl.textContent = event.subtitle || '';

  const metaEl = document.getElementById('event-meta');
  if (metaEl) {
    const parts = [];
    if (event.event_date) parts.push(`🗓️ ${formatDate(event.event_date)}`);
    if (event.location)   parts.push(`📍 ${event.location}`);
    metaEl.textContent = parts.join('   ·   ');
    metaEl.style.display = parts.length ? 'block' : 'none';
  }

  const contentEl = document.getElementById('event-content');
  if (contentEl) contentEl.innerHTML = event.content || '';

  // Форма записи — только для предстоящих мероприятий
  const signupSection = document.getElementById('event-signup-section');
  const pastNotice     = document.getElementById('event-past-notice');

  if (event.is_past) {
    if (signupSection) signupSection.style.display = 'none';
    if (pastNotice) pastNotice.style.display = 'block';
  } else {
    if (signupSection) signupSection.style.display = 'block';
    if (pastNotice) pastNotice.style.display = 'none';

    const form       = document.getElementById('event-signup-form');
    const submitBtn  = document.getElementById('event-signup-submit');
    const successBox = document.getElementById('event-signup-success');

    form?.addEventListener('submit', async (e) => {
      e.preventDefault();
      const data = Object.fromEntries(new FormData(form));

      if (!data.fullName?.trim()) {
        toast.error('Укажите ваше ФИО');
        return;
      }
      if (!data.contactMethod) {
        toast.error('Выберите удобную соцсеть');
        return;
      }
      if (!data.contact?.trim()) {
        toast.error('Укажите номер для связи');
        return;
      }
      if (!data.consent) {
        toast.warn('Необходимо согласие с политикой конфиденциальности');
        return;
      }

      submitBtn.disabled    = true;
      submitBtn.textContent = 'Отправляем...';

      try {
        await api.submitEventSignup(event.id, {
          fullName:      data.fullName.trim(),
          contactMethod: data.contactMethod,
          contact:       data.contact.trim(),
        });
        form.style.display = 'none';
        if (successBox) successBox.style.display = 'block';
      } catch (err) {
        toast.error('Произошла ошибка. Попробуйте ещё раз.');
        submitBtn.disabled    = false;
        submitBtn.textContent = 'Свяжемся с вами по этому контакту';
      }
    });
  }

  new FadeInObserver();
}

init();
