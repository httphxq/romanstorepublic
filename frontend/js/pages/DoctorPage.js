import { api } from '../core/Api.js';
import { modal } from '../components/Modal.js';
import { Accordion } from '../components/Accordion.js';
import { DoctorCard } from '../components/DoctorCard.js';
import { FadeInObserver } from '../components/FadeInObserver.js';

async function init() {
  const params = new URLSearchParams(window.location.search);
  const id     = params.get('id');

  if (!id) {
    document.getElementById('doctor-name').textContent = 'Врач не найден';
    return;
  }

  let doctor  = null;
  let reviews = [];

  try {
    const data = await api.getDoctorById(id);
    doctor  = data?.doctor  || null;
    reviews = data?.reviews || [];
  } catch (e) {
    console.error('Ошибка загрузки врача:', e);
  }

  if (!doctor) {
    document.getElementById('doctor-name').textContent = 'Врач не найден';
    return;
  }

  // Фото
  const photo = document.getElementById('doctor-photo');
  if (photo) {
    if (doctor.photo_url) {
      photo.src = doctor.photo_url;
    } else {
      photo.style.display = 'none';
    }
    photo.onerror = () => { photo.style.display = 'none'; };
  }

  // Основная инфо
  document.getElementById('doctor-name').textContent = doctor.name;
  document.getElementById('doctor-spec').textContent = doctor.specialization || '';
  document.getElementById('doctor-exp').textContent  = doctor.experience || '';

  // Направления помощи
  const helpsList = document.getElementById('doctor-helps-list');
  if (helpsList) {
    const helps = doctor.helps || [];
    helpsList.innerHTML = helps.length
      ? helps.map(h => `<li class="doctor-helps__item">${h}</li>`).join('')
      : '<li class="doctor-helps__item">Информация уточняется</li>';
  }

  // О враче
  const aboutEl = document.getElementById('doctor-about-text');
  if (aboutEl) aboutEl.textContent = doctor.about || '';

  // Аккордеон
  const diagEl = document.getElementById('accordion-diagnostics');
  if (diagEl) diagEl.textContent = doctor.diagnostics || 'Информация уточняется';
  const expEl = document.getElementById('accordion-experience');
  if (expEl) expEl.textContent = doctor.experience_detail || 'Информация уточняется';
  const eduEl = document.getElementById('accordion-education');
  if (eduEl) eduEl.textContent = doctor.education || 'Информация уточняется';

  new Accordion(document.getElementById('doctor-accordion'));

  // Отзывы
  const reviewsSlider = document.getElementById('doctor-reviews-slider');
  if (reviewsSlider) {
    reviewsSlider.innerHTML = reviews.length
      ? reviews.map((r, i) => DoctorCard.renderReviewCard(r, i)).join('')
      : '<p style="padding:0 25px;color:#A89080;font-size:13px;">Отзывов пока нет</p>';
  }

  // Цена
  const priceEl = document.getElementById('doctor-price');
  if (priceEl) priceEl.textContent = doctor.price || 'Уточняйте';

  // Кнопки записи
  document.getElementById('btn-book-top')?.addEventListener('click', () => {
    modal.open(doctor.id, doctor.name, 'book');
  });
  document.getElementById('btn-book-bottom')?.addEventListener('click', () => {
    modal.open(doctor.id, doctor.name, 'book');
  });
  document.getElementById('btn-question')?.addEventListener('click', () => {
    modal.open(doctor.id, doctor.name, 'question');
  });

  new FadeInObserver();
}

init();
