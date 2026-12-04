import { api } from '../core/Api.js';

function render(r) {
  const rating   = Math.round(r.rating || 5);
  const stars    = '★'.repeat(rating) + '☆'.repeat(5 - rating);
  const name     = r.author_name || '—';
  const initials = name.charAt(0).toUpperCase();
  const title    = r.title || '';
  const date     = r.created_at
    ? new Date(r.created_at).toLocaleDateString('ru', { day:'numeric', month:'long', year:'numeric' })
    : '';
  const docName  = r.doctor_name || null;
  const docSpec  = r.doctor_spec || null;
  const docId    = r.doctor_id_ref || r.doctor_id || null;
  const doctorPhoto = r.doctor_photo_url || '';

  const rawText = r.full_text || r.text || '';
  const paragraphs = rawText.split(/\n\n+/).filter(Boolean);

  document.title = (title || 'Отзыв') + ' — ROMANSTORE ГИД';

  document.getElementById('review-detail').innerHTML = `
    <div class="review-detail__card">
      <div class="review-detail__top">
        <div class="review-card__avatar review-card__avatar--lg">${initials}</div>
        <div>
          <div class="review-detail__author">${name}</div>
          ${date ? `<div class="review-detail__date">${date}</div>` : ''}
          <div class="review-detail__stars">${stars}</div>
        </div>
      </div>
      ${title ? `<h1 class="review-detail__title">${title}</h1>` : ''}
      <div class="review-detail__text">
        ${paragraphs.map(p => `<p>${p}</p>`).join('')}
      </div>
      ${docName ? `
        <div class="review-detail__doctor">
          <div class="review-detail__doctor-label">Специалист</div>
          <a href="${docId ? `doctor.html?id=${docId}` : 'specialists.html'}"
             class="review-detail__doctor-card">
            <div class="review-card__doctor-avatar">
              <img 
                src="${doctorPhoto || 'assets/images/doctor-placeholder.svg'}" 
                alt="${docName}" 
                style="width: 100%; height: 100%; object-fit: cover; border-radius: 50%;"
                onerror="this.onerror=null;this.src='assets/images/doctor-placeholder.svg'"
              />
            </div>
            <div>
              <div class="review-card__doctor-name">${docName}</div>
              ${docSpec ? `<div class="review-card__doctor-spec">${docSpec}</div>` : ''}
            </div>
            <span class="review-detail__doctor-btn">Подробнее</span>
          </a>
        </div>
      ` : ''}
    </div>
  `;
}

async function init() {
  const id = parseInt(new URLSearchParams(location.search).get('id'));
  const container = document.getElementById('review-detail');

  if (!id) {
    container.innerHTML = '<p style="text-align:center;color:#A89080;padding:60px 25px;">Отзыв не найден</p>';
    return;
  }

  try {
    const data = await api.get(`/reviews/${id}`);
    if (data?.review) {
      render(data.review);
    } else {
      container.innerHTML = '<p style="text-align:center;color:#A89080;padding:60px 25px;">Отзыв не найден</p>';
    }
  } catch (e) {
    console.error('Ошибка загрузки отзыва:', e);
    container.innerHTML = '<p style="text-align:center;color:#A89080;padding:60px 25px;">Не удалось загрузить отзыв</p>';
  }
}

init();