import { api } from '../core/Api.js';
import { FadeInObserver } from '../components/FadeInObserver.js';

async function init() {
  // Статьи для блока "Специально для вас"
  const articlesSlider = document.getElementById('specialists-articles');
  if (articlesSlider) {
    try {
      const data = await api.getArticles({ limit: 3, featured: 'true' });
      const articles = data?.articles || data?.featured || [];
      articlesSlider.innerHTML = articles.length
        ? articles.map(a => `
            <div class="article-card-small" onclick="location.href='article-detail.html?id=${a.id}'">
              <div class="article-card-small__img" style="background:linear-gradient(135deg,#C4A882,#8B6F5E);height:130px;"></div>

              <div class="article-card-small__body">
                <div class="article-card-small__tag">${a.tag || 'Статья'}</div>
                <div class="article-card-small__title">${a.title}</div>
                <span class="article-card-small__btn">Подробнее</span>
              </div>
            </div>
          `).join('')
        : '<p style="padding:0 20px;color:#A89080;font-size:13px;">Скоро здесь появятся статьи</p>';
    } catch (e) {
      console.error('Ошибка загрузки статей:', e.message);
    }
  }

  new FadeInObserver();
}

init();
