import { api }   from '../core/Api.js';
import { toast } from '../components/Toast.js';

const consentEl = document.getElementById('fb-consent');
const submitBtn = document.getElementById('fb-submit');

consentEl.addEventListener('change', () => {
  submitBtn.disabled = !consentEl.checked;
});

submitBtn.addEventListener('click', async () => {
  const name    = document.getElementById('fb-name').value.trim();
  const contact = document.getElementById('fb-contact').value.trim();
  const message = document.getElementById('fb-message').value.trim();

  if (!message) {
    toast.warn('Напишите сообщение перед отправкой');
    return;
  }
  if (!consentEl.checked) {
    toast.warn('Необходимо согласие с политикой конфиденциальности');
    return;
  }

  submitBtn.textContent = 'Отправляем...';
  submitBtn.disabled    = true;

  try {
    await api.submitLead({
      firstName: name || null,
      contact:   contact || null,
      question:  message,
      type:      'feedback',
    });
    document.getElementById('fb-form').style.display    = 'none';
    document.getElementById('fb-success').style.display = 'block';
  } catch (e) {
    toast.error('Ошибка отправки. Попробуйте позже.');
    submitBtn.textContent = 'Отправить';
    submitBtn.disabled    = false;
  }
});
