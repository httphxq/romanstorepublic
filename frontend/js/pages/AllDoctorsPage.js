import { api } from '../core/Api.js';
import { DoctorCard } from '../components/DoctorCard.js';
import { FeaturedCarousel } from '../components/FeaturedCarousel.js';
import { FadeInObserver } from '../components/FadeInObserver.js';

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
  fertility_specialist: 'Специалисты по фертильности',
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

let allDoctors = [];
let currentCategory = '';
let carousel = null;

// Все категории врача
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

  // Featured врачи текущей категории (или все featured если категория не выбрана)
  const featured = currentCategory
    ? doctors.filter(d => d.tier === 'featured' && doctorMatchesCategory(d, currentCategory))
    : doctors.filter(d => d.tier === 'featured');

  const list = featured.length ? featured : [];

  if (!list.length) {
    container.innerHTML = '<p style="text-align:center;color:#A89080;padding:16px 25px;font-size:13px;">Нет рекомендованных специалистов</p>';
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

  // Стандартные врачи (не featured) текущей категории
  const filtered = currentCategory
    ? doctors.filter(d => d.tier !== 'featured' && doctorMatchesCategory(d, currentCategory))
    : doctors.filter(d => d.tier !== 'featured');

  container.innerHTML = filtered.length
    ? filtered.map(d => DoctorCard.renderListItem(d)).join('')
    : '<p style="padding:16px;color:#A89080;font-size:13px;">Специалисты не найдены</p>';

  container.querySelectorAll('.doctor-list-item').forEach(item => {
    item.addEventListener('click', () => {
      location.href = `doctor.html?id=${item.dataset.doctorId}`;
    });
  });
}

function renderTabs(categories) {
  // Верхние вкладки (над featured)
  const topTabs = document.getElementById('all-doctors-category-tabs');
  if (topTabs) {
    topTabs.innerHTML = [
      `<button class="results-tab active" data-category="">Все</button>`,
      ...categories.map(c =>
        `<button class="results-tab" data-category="${c}">${LABELS[c] || c}</button>`
      )
    ].join('');
  }

  // Нижние вкладки (над списком стандартных)
  const bottomTabs = document.getElementById('all-doctors-tabs');
  if (bottomTabs) {
    bottomTabs.innerHTML = [
      `<button class="all-doctors-tab active" data-category="">Все</button>`,
      ...categories.map(c =>
        `<button class="all-doctors-tab" data-category="${c}">${LABELS[c] || c}</button>`
      )
    ].join('');
  }
}

function bindTabs() {
  document.querySelectorAll('.results-tab').forEach(tab => {
    tab.addEventListener('click', () => {
      document.querySelectorAll('.results-tab').forEach(t => t.classList.remove('active'));
      tab.classList.add('active');
      currentCategory = tab.dataset.category;
      // Синхронизируем нижние вкладки
      document.querySelectorAll('.all-doctors-tab').forEach(t => {
        t.classList.toggle('active', t.dataset.category === currentCategory);
      });
      renderFeatured(allDoctors);
      renderAll(allDoctors);
    });
  });

  document.querySelectorAll('.all-doctors-tab').forEach(tab => {
    tab.addEventListener('click', () => {
      document.querySelectorAll('.all-doctors-tab').forEach(t => t.classList.remove('active'));
      tab.classList.add('active');
      currentCategory = tab.dataset.category;
      // Синхронизируем верхние вкладки
      document.querySelectorAll('.results-tab').forEach(t => {
        t.classList.toggle('active', t.dataset.category === currentCategory);
      });
      renderFeatured(allDoctors);
      renderAll(allDoctors);
    });
  });
}

async function init() {
  try {
    const data = await api.getDoctors();
    allDoctors = data?.doctors || [];
  } catch (e) {
    console.error('Ошибка загрузки врачей:', e.message);
    document.getElementById('featured-doctors')?.insertAdjacentHTML(
      'beforebegin',
      '<p style="text-align:center;color:#A89080;padding:16px 25px;font-size:13px;">Не удалось загрузить специалистов</p>'
    );
    new FadeInObserver();
    return;
  }

  // Собираем только те категории в которых есть врачи
  const categorySet = new Set();
  allDoctors.forEach(d => getDoctorCategories(d).forEach(c => categorySet.add(c)));
  const categories = [...categorySet];

  renderTabs(categories);
  renderFeatured(allDoctors);
  renderAll(allDoctors);
  bindTabs();

  new FadeInObserver();
}

init();
