import { api } from '../core/Api.js';
import { DoctorCard } from '../components/DoctorCard.js';
import { FadeInObserver } from '../components/FadeInObserver.js';

async function init() {
  const params = new URLSearchParams(window.location.search);
  const id = params.get('id');

  if (!id) {
    document.getElementById('article-title')?.textContent !== undefined &&
      (document.getElementById('article-title').textContent = 'Статья не найдена');
    return;
  }

  let article = null;

  try {
    const data = await api.getArticleById(id);
    article = data?.article || null;
  } catch (e) {
    console.error('Ошибка загрузки статьи:', e.message);
  }

  if (!article) {
    document.getElementById('article-title').textContent = 'Статья не найдена';
    return;
  }

  document.title = article.title + ' — ROMANSTORE ГИД';

  const img = document.getElementById('article-img');
  if (img) {
    if (article.image_url) {
      img.src = article.image_url;
    } else {
      img.style.background = 'linear-gradient(135deg, #C4A882, #8B6F5E)';
    }
  }

  const tagEl = document.getElementById('article-tag');
  if (tagEl) tagEl.textContent = article.tag || 'Статья';

  const titleEl = document.getElementById('article-title');
  if (titleEl) titleEl.textContent = article.title || '';

  const subtitleEl = document.getElementById('article-subtitle');
  if (subtitleEl) subtitleEl.textContent = article.subtitle || '';

  // Партнёр
  if (article.partner_name) {
    const partnerBlock = document.getElementById('article-partner');
    if (partnerBlock) {
      partnerBlock.style.display = 'flex';
      const nameEl = document.getElementById('article-partner-name');
      if (nameEl) nameEl.textContent = article.partner_name;
    }
  }

  // Контент
  const contentEl = document.getElementById('article-content');
  if (contentEl) contentEl.innerHTML = article.content || '';

  // Врачи
  const doctorsList = document.getElementById('article-doctors-list');
  if (doctorsList && article.doctors?.length) {
    doctorsList.innerHTML = article.doctors.map(d => DoctorCard.renderListItem(d)).join('');
    doctorsList.querySelectorAll('.doctor-list-item').forEach(item => {
      item.addEventListener('click', () => {
        location.href = `doctor.html?id=${item.dataset.doctorId}`;
      });
    });
  }

  new FadeInObserver();
}

init();
