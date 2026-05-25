import { api } from '../core/Api.js';
import { FadeInObserver } from '../components/FadeInObserver.js';

async function init() {
  const grid    = document.getElementById('articles-grid');
  const monthly = document.getElementById('monthly-articles');

  let articles = [];

  try {
    const data = await api.getArticles();
    articles = data?.articles || [];
  } catch (e) {
    console.error('Ошибка загрузки статей:', e.message);
  }

  const renderCard = (a) => `
    <div class="article-card-full fade-in" onclick="location.href='article-detail.html?id=${a.id}'">
      ${a.image_url
        ? `<img class="article-card-full__img" src="${a.image_url}" alt="${a.title}">`
        : `<div class="article-card-full__img" style="background:linear-gradient(135deg,#C4A882,#8B6F5E);"></div>`
      }
      <div class="article-card-full__body">
        <div class="article-card-full__meta">
          <span class="article-card-full__tag">${a.tag || 'Статья'}</span>
          ${a.published_at ? `<span class="article-card-full__date">${new Date(a.published_at).toLocaleDateString('ru', {month:'long',year:'numeric'})}</span>` : ''}
        </div>
        <h3 class="article-card-full__title">${a.title}</h3>
        <p class="article-card-full__excerpt">${a.excerpt || ''}</p>
        ${a.partner_name ? `
          <div class="article-card-full__partner">
            <div class="article-card-full__partner-logo"></div>
            <span class="article-card-full__partner-name">${a.partner_name}</span>
          </div>` : ''}
      </div>
    </div>
  `;

  if (grid) {
    grid.innerHTML = articles.length
      ? articles.map(renderCard).join('')
      : '<p style="padding:32px 25px;color:#A89080;font-size:13px;text-align:center;">Статьи появятся здесь</p>';
  }

  if (monthly) {
    monthly.innerHTML = articles.slice(0, 3).map(a => `
      <div class="article-card-small" onclick="location.href='article-detail.html?id=${a.id}'">
        <div class="article-card-small__img" style="background:linear-gradient(135deg,#C4A882,#8B6F5E);height:130px;"></div>
        <div class="article-card-small__body">
          <div class="article-card-small__tag">${a.tag || 'Статья'}</div>
          <div class="article-card-small__title">${a.title}</div>
          <span class="article-card-small__btn">Подробнее</span>
        </div>
      </div>
    `).join('');
  }

  new FadeInObserver();
}

init();
