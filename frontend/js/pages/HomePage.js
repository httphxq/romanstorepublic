import { api } from '../core/Api.js';
import { Marquee } from '../components/Marquee.js';
import { DoctorCard } from '../components/DoctorCard.js';
import { FadeInObserver } from '../components/FadeInObserver.js';

const BRANDS = [
  { name: 'Мать и Дитя', logo: '' },
  { name: 'Joonik Premium', logo: '' },
  { name: 'BabyBoom', logo: '' },
  { name: 'MamaHealth', logo: '' },
  { name: 'NutriMom', logo: '' },
  { name: 'PsychoCare', logo: '' },
];

async function init() {
  new Marquee(document.getElementById('brands-marquee'), BRANDS);

  // Отзывы из БД
  const reviewsSlider = document.getElementById('reviews-slider');
  if (reviewsSlider) {
    try {
      const data = await api.get('/reviews');
      const reviews = (data?.reviews || []).slice(0, 7);
      reviewsSlider.innerHTML = reviews.length
        ? reviews.map((r, i) => DoctorCard.renderReviewCard(r, i)).join('')
        : '<p style="padding:0 25px;color:#A89080;font-size:13px;">Отзывов пока нет</p>';
    } catch (e) {
      console.error('Ошибка загрузки отзывов:', e.message);
      reviewsSlider.innerHTML = '';
    }
  }

  // Статьи из БД
  const articlesSlider = document.getElementById('articles-preview-slider');
  if (articlesSlider) {
    try {
      const data = await api.getArticles({ limit: 3 });
      const articles = data?.articles || [];
      articlesSlider.innerHTML = articles.length
        ? articles.map(a => {
            // ИСПРАВЛЕНО: Находим поле картинки статьи из админки
            const articleImg = a.image_url || a.image || a.photo || '';

            return `
              <div class="article-card-small" onclick="location.href='article-detail.html?id=${a.id}'">
                <div class="article-card-small__img" style="background: linear-gradient(135deg,#C4A882,#8B6F5E); height:130px; overflow: hidden; position: relative;">
                  ${articleImg ? `<img src="${articleImg}" alt="${a.title}" style="width:100%; height:100%; object-fit:cover; display:block;">` : ''}
                </div>
                <div class="article-card-small__body">
                  <div class="article-card-small__tag">${a.tag || 'Статья'}</div>
                  <div class="article-card-small__title">${a.title}</div>
                  <span class="article-card-small__btn">Подробнее</span>
                </div>
              </div>
            `;
          }).join('')
        : '<p style="padding:0 25px;color:#A89080;font-size:13px;">Статьи появятся здесь</p>';
    } catch (e) {
      console.error('Ошибка загрузки статей:', e.message);
      articlesSlider.innerHTML = '';
    }
  }

  // Товары магазина из БД
  const shopSlider = document.getElementById('shop-slider');
  if (shopSlider) {
    try {
      const data = await api.get('/products');
      const products = data?.products || [];
      if (products.length) {
        shopSlider.innerHTML = products.map(p => `
          <div class="shop-card" ${p.shop_url ? `onclick="window.open('${p.shop_url}','_blank')"` : ''} style="${p.shop_url ? 'cursor:pointer;' : ''}">
            <div class="shop-card__img" style="background:linear-gradient(135deg,#C4A882,#8B6F5E);display:flex;align-items:center;justify-content:center;color:white;font-size:13px;">
              ${p.image_url ? `<img src="${p.image_url}" style="width:100%;height:100%;object-fit:cover;">` : p.name}
            </div>
            <div class="shop-card__body">
              <div class="shop-card__name">${p.name}</div>
              <div class="shop-card__price">${p.price}</div>
            </div>
          </div>
        `).join('');
      }
    } catch (e) {
      console.error('Ошибка загрузки товаров:', e.message);
    }
  }

  new FadeInObserver();
}

init();
