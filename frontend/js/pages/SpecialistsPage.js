import { api } from '../core/Api.js';
import { FadeInObserver } from '../components/FadeInObserver.js';

async function init() {
  // 1. ДИНАМИЧЕСКИЕ КАТЕГОРИИ СВЯЗАННЫЕ С ВРАЧАМИ
  const categoriesContainer = document.getElementById('categories-list');
  if (categoriesContainer) {
    try {
      // Пытаемся получить врачей через твой класс api, либо через обычный fetch
      let doctors = [];
      if (typeof api.getDoctors === 'function') {
        const data = await api.getDoctors();
        doctors = data?.doctors || [];
      } else {
        const response = await fetch('/api/doctors');
        if (response.ok) {
          const data = await response.json();
          doctors = data.doctors || [];
        }
      }

      // Собираем только реально существующие у активных врачей категории
      const activeCategories = new Map();

      doctors.forEach(doctor => {
        if (doctor.category_slugs && doctor.category_names) {
          doctor.category_slugs.forEach((slug, index) => {
            const name = doctor.category_names[index];
            if (slug && name) {
              activeCategories.set(slug, name); // Map автоматически уберет дубликаты
            }
          });
        }
      });

      // Рендерим кнопки категорий
      if (activeCategories.size > 0) {
        categoriesContainer.innerHTML = ''; // Очищаем от статики
        activeCategories.forEach((name, slug) => {
          const categoryLink = document.createElement('a');
          categoryLink.href = `results.html?category=${slug}`;
          categoryLink.className = 'category-item';
          categoryLink.textContent = name;
          categoriesContainer.appendChild(categoryLink);
        });
      } else {
        categoriesContainer.innerHTML = '<p style="padding:0 20px;color:#A89080;font-size:13px;">Сейчас нет доступных категорий специалистов.</p>';
      }

    } catch (err) {
      console.error('Ошибка загрузки динамических категорий:', err.message);
      categoriesContainer.innerHTML = '<p style="padding:0 20px;color:red;font-size:13px;">Ошибка загрузки категорий</p>';
    }
  }

  // 2. Статьи для блока "Специально для вас"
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