import { api } from '../core/Api.js';
import { DoctorCard } from '../components/DoctorCard.js';
import { FeaturedCarousel } from '../components/FeaturedCarousel.js';
import { FadeInObserver } from '../components/FadeInObserver.js';

let currentSlugs = []; // активные slug-фильтры
let allDoctors   = [];
let carousel     = null;

// slug → человекочитаемое название
const slugNamesMap = new Map();

function doctorMatchesSlugs(d) {
  if (currentSlugs.length === 0) return true;
  const docSlugs = Array.isArray(d.slugs) ? d.slugs : [];
  return currentSlugs.every(slug => docSlugs.includes(slug));
}

function renderFeatured(doctors) {
  const container = document.getElementById('featured-doctors');
  if (!container) return;

  const featuredAll      = doctors.filter(d => d.tier === 'featured');
  const featuredFiltered = featuredAll.filter(doctorMatchesSlugs);
  const list = featuredFiltered.length ? featuredFiltered : featuredAll;

  container.innerHTML = '';
  if (!list.length) {
    container.innerHTML = '<p style="text-align:center;color:#A89080;padding:24px;font-size:13px;">Нет рекомендованных специалистов</p>';
    return;
  }
  carousel = new FeaturedCarousel(container, list, (doctorId) => {
    location.href = `doctor.html?id=${doctorId}`;
  });
}

function renderAll(doctors) {
  const container = document.getElementById('all-doctors-list');
  if (!container) return;

  const filtered = doctors.filter(doctorMatchesSlugs);
  container.innerHTML = filtered.length
    ? filtered.map(d => DoctorCard.renderListItem(d)).join('')
    : '<p style="padding:16px;color:#A89080;font-size:13px;">Специалисты не найдены</p>';

  container.querySelectorAll('.doctor-list-item').forEach(item => {
    item.addEventListener('click', () => {
      location.href = `doctor.html?id=${item.dataset.doctorId}`;
    });
  });
}

function updateTabs(slugs) {
  ['results-tabs', 'all-doctors-tabs'].forEach(containerId => {
    const el = document.getElementById(containerId);
    if (!el) return;

    const cls = containerId === 'results-tabs' ? 'results-tab' : 'all-doctors-tab';
    const isAllActive = currentSlugs.length === 0;

    let html = `<button class="${cls}${isAllActive ? ' active' : ''}" data-slug="all">Все</button>`;
    html += slugs.map(slug => {
      const name    = slugNamesMap.get(slug) || slug;
      const isActive = currentSlugs.includes(slug);
      return `<button class="${cls}${isActive ? ' active' : ''}" data-slug="${slug}">${name}</button>`;
    }).join('');

    el.innerHTML = html;
  });
}

function bindTabs() {
  document.addEventListener('click', (e) => {
    const tab = e.target.closest('.results-tab, .all-doctors-tab');
    if (!tab) return;

    const slug = tab.dataset.slug;
    currentSlugs = (slug === 'all') ? [] : [slug];

    document.querySelectorAll('.results-tab, .all-doctors-tab').forEach(t => {
      t.classList.toggle('active', t.dataset.slug === slug);
    });

    renderFeatured(allDoctors);
    renderAll(allDoctors);
  });
}

async function init() {
  const params   = new URLSearchParams(window.location.search);
  const stage    = params.get('stage');
  const cats     = params.get('cats');
  const category = params.get('category');

  try {
    let data;
    if (category) {
      data = await api.post('/quiz/match', { buttonCategory: category });
    } else if (stage && cats) {
      data = await api.post('/quiz/match', { stage, categories: cats.split(',') });
    } else {
      data = await api.getDoctors();
    }

    allDoctors = data?.all || data?.doctors || [
      ...(data?.featured || []),
      ...(data?.standard || []),
    ];
  } catch (e) {
    console.error('Ошибка загрузки врачей:', e);
    return;
  }

  // Собираем уникальные slugs из всех врачей
  // slug → название берём из specialization_names по совпадению
  // (или просто показываем slug как есть если названия нет)
  const slugSet = new Set();

  allDoctors.forEach(d => {
    if (!Array.isArray(d.slugs)) return;
    d.slugs.forEach(slug => {
      if (!slug) return;
      slugSet.add(slug);

      // Пытаемся найти человекочитаемое имя для этого slug
      // Ищем среди specialization_names если slug совпадает по позиции
      // Или просто капитализируем slug как fallback
      if (!slugNamesMap.has(slug)) {
        // Ищем среди category_slugs → category_names
        if (Array.isArray(d.category_slugs) && Array.isArray(d.category_names)) {
          const idx = d.category_slugs.indexOf(slug);
          if (idx !== -1 && d.category_names[idx]) {
            slugNamesMap.set(slug, d.category_names[idx]);
            return;
          }
        }
        // Fallback: slug с большой буквы, подчёркивания → пробелы
        slugNamesMap.set(slug, slug.replace(/_/g, ' ').replace(/^\w/, c => c.toUpperCase()));
      }
    });
  });

  const slugs = Array.from(slugSet).sort((a, b) =>
    (slugNamesMap.get(a) || a).localeCompare(slugNamesMap.get(b) || b, 'ru')
  );

  updateTabs(slugs);
  bindTabs();
  renderFeatured(allDoctors);
  renderAll(allDoctors);
  new FadeInObserver();
}

init();
