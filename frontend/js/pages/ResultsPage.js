import { api } from '../core/Api.js';
import { DoctorCard } from '../components/DoctorCard.js';
import { FeaturedCarousel } from '../components/FeaturedCarousel.js';
import { FadeInObserver } from '../components/FadeInObserver.js';

let currentCategory = '';
let carousel = null;
let allDoctors = [];

const LABELS = {
  gynecology:    'Гинекологи',
  nutrition:     'Нутрициологи',
  psychology:    'Психологи',
  pediatrics:    'Педиатры',
  doula:         'Доулы',
  planning:      'Планирование / ЭКО',
  pregnancy:     'Беременность',
  recovery:      'Восстановление',
  breastfeeding: 'Грудное вскармливание',
  plastic:       'Пластика',
  reproductive_endocrinology: 'Репродуктологи',
  fertility_specialist:       'Специалисты по фертильности',
  andrology:     'Андрологи',
  genetics:      'Генетики',
  endocrinology: 'Эндокринологи',
  obstetrics:    'Акушеры',
  fetal_medicine:'Пренатальная диагностика',
  physiotherapy: 'Физиотерапевты',
  osteopathy:    'Остеопаты',
  pelvic_floor:  'Тазовое дно',
  lactation_consultant: 'Консультанты по лактации',
  child_sleep:   'Сон ребёнка',
  postpartum_support: 'Поддержка после родов',
  speech_therapy:'Логопеды',
  pediatric_neurology: 'Детские неврологи',
  sexology:      'Сексологи',
  hematology:    'Гематологи',
  functional_medicine: 'Функциональная медицина',
  ultrasound:    'УЗИ специалисты',
  lactation_prep:'Подготовка к ГВ',
  childbirth_education: 'Подготовка к родам',
};

function getDoctorCategories(d) {
  const fromArray = Array.isArray(d.category_slugs) ? d.category_slugs : [];
  const fromSlug  = d.category_slug ? [d.category_slug] : [];
  return [...new Set([...fromArray, ...fromSlug])];
}

function doctorMatchesCategory(d, cat) {
  return getDoctorCategories(d).includes(cat);
}

function renderFeatured(doctors) {
  const container = document.getElementById('featured-doctors');
  if (!container) return;

  const featuredAll = doctors.filter(d => d.tier === 'featured');
  const featuredFiltered = currentCategory
    ? featuredAll.filter(d => doctorMatchesCategory(d, currentCategory))
    : featuredAll;

  const list = featuredFiltered.length ? featuredFiltered : featuredAll;

  if (!list.length) {
    container.innerHTML = '<p style="text-align:center;color:#A89080;padding:24px;font-size:13px;">Нет рекомендованных специалистов</p>';
    return;
  }

  carousel = new FeaturedCarousel(
    container,
    list,
    (doctorId) => { location.href = `doctor.html?id=${doctorId}`; }
  );
}

function renderAll(doctors) {
  const container = document.getElementById('all-doctors-list');
  if (!container) return;

  const filtered = currentCategory
    ? doctors.filter(d => doctorMatchesCategory(d, currentCategory))
    : doctors;

  container.innerHTML = filtered.length
    ? filtered.map(d => DoctorCard.renderListItem(d)).join('')
    : '<p style="padding:16px;color:#A89080;font-size:13px;">Специалисты не найдены</p>';

  container.querySelectorAll('.doctor-list-item').forEach(item => {
    item.addEventListener('click', () => {
      location.href = `doctor.html?id=${item.dataset.doctorId}`;
    });
  });
}

function updateTabs(categories) {
  ['results-tabs', 'all-doctors-tabs'].forEach(containerId => {
    const el = document.getElementById(containerId);
    if (!el) return;
    const cls = containerId === 'results-tabs' ? 'results-tab' : 'all-doctors-tab';
    el.innerHTML = categories.map((c, i) =>
      `<button class="${cls}${i === 0 ? ' active' : ''}" data-category="${c}">${LABELS[c] || c}</button>`
    ).join('');
  });
}

function bindTabs() {
  document.querySelectorAll('.results-tab, .all-doctors-tab').forEach(tab => {
    tab.addEventListener('click', () => {
      tab.closest('div').querySelectorAll('button').forEach(t => t.classList.remove('active'));
      tab.classList.add('active');
      currentCategory = tab.dataset.category;
      renderFeatured(allDoctors);
      renderAll(allDoctors);
    });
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
      currentCategory = category;
    } else if (stage && cats) {
      data = await api.post('/quiz/match', {
        stage,
        categories: cats.split(',').filter(Boolean),
      });
    } else {
      data = await api.getDoctors();
    }

    const featured = data?.featured || [];
    const standard = data?.standard || [];
    allDoctors = data?.all || data?.doctors || [...featured, ...standard];

  } catch (e) {
    console.error('Ошибка загрузки врачей:', e.message);
    document.getElementById('featured-doctors')?.insertAdjacentHTML(
      'beforebegin',
      '<p style="text-align:center;color:#A89080;padding:16px 25px;font-size:13px;">Не удалось загрузить специалистов.</p>'
    );
    new FadeInObserver();
    return;
  }

  // Вкладки только из реальных категорий врачей
  const categorySet = new Set();
  allDoctors.forEach(d => {
    getDoctorCategories(d).forEach(c => categorySet.add(c));
  });
  const categories = [...categorySet];

  if (!currentCategory && categories.length) {
    currentCategory = categories[0];
  }

  // Всегда обновляем вкладки — даже если одна категория
  updateTabs(categories);

  renderFeatured(allDoctors);
  renderAll(allDoctors);
  bindTabs();

  new FadeInObserver();
}

init();
