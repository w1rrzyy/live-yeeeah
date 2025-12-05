/* ==========================================
   АТМОСФЕРА - Живой сайт
   script.js - Основной JavaScript
   ========================================== */

// ==========================================
// УПРАВЛЕНИЕ ТЕМОЙ (ВРЕМЯ СУТОК И НАСТРОЕНИЕ)
// ==========================================

// Определение времени суток по часам
function getTimeOfDay() {
  const hour = new Date().getHours();
  if (hour >= 5 && hour < 12) return 'morning';
  if (hour >= 12 && hour < 17) return 'day';
  if (hour >= 17 && hour < 21) return 'evening';
  return 'night';
}

// Тексты для разного времени суток
const timeTexts = {
  morning: {
    greeting: 'Доброе утро',
    subtitle: 'Начните день с вдохновения и новых идей'
  },
  day: {
    greeting: 'Добрый день',
    subtitle: 'Время для великих свершений и ярких эмоций'
  },
  evening: {
    greeting: 'Добрый вечер',
    subtitle: 'Насладитесь моментом спокойствия и тепла'
  },
  night: {
    greeting: 'Доброй ночи',
    subtitle: 'Погрузитесь в атмосферу тайн и волшебства'
  }
};

const timeLabels = {
  morning: 'Утро',
  day: 'День',
  evening: 'Вечер',
  night: 'Ночь'
};

const moodLabels = {
  calm: 'Спокойствие',
  energetic: 'Энергия',
  mysterious: 'Загадка'
};

// Состояние приложения
let state = {
  timeOfDay: getTimeOfDay(),
  mood: 'calm',
  autoTime: true
};

// Загрузка состояния из localStorage
function loadState() {
  const saved = localStorage.getItem('atmosphere-state');
  if (saved) {
    const parsed = JSON.parse(saved);
    state.mood = parsed.mood || 'calm';
    state.autoTime = parsed.autoTime !== false;
    if (!state.autoTime && parsed.timeOfDay) {
      state.timeOfDay = parsed.timeOfDay;
    }
  }
}

// Сохранение состояния
function saveState() {
  localStorage.setItem('atmosphere-state', JSON.stringify(state));
}

// Применение темы
function applyTheme() {
  document.documentElement.setAttribute('data-time', state.timeOfDay);
  document.documentElement.setAttribute('data-mood', state.mood);
  
  // Обновление UI
  updateHeroContent();
  updateControlButtons();
  updateMobileMenuButtons();
}

// Обновление контента hero секции
function updateHeroContent() {
  const greetingEl = document.querySelector('.hero__greeting');
  const subtitleEl = document.querySelector('.hero__subtitle-text');
  const heroImages = document.querySelectorAll('.hero__bg-image');
  
  if (greetingEl) {
    greetingEl.textContent = timeTexts[state.timeOfDay].greeting;
  }
  
  if (subtitleEl) {
    subtitleEl.textContent = timeTexts[state.timeOfDay].subtitle;
  }
  
  // Переключение изображений
  heroImages.forEach(img => {
    if (img.dataset.time === state.timeOfDay) {
      img.style.opacity = '1';
    } else {
      img.style.opacity = '0';
    }
  });
}

// Обновление кнопок управления в шапке
function updateControlButtons() {
  // Кнопка времени
  const timeBtn = document.querySelector('.time-control-btn');
  if (timeBtn) {
    const label = timeBtn.querySelector('.control-label');
    if (label) label.textContent = timeLabels[state.timeOfDay];
  }
  
  // Кнопка настроения
  const moodBtn = document.querySelector('.mood-control-btn');
  if (moodBtn) {
    const label = moodBtn.querySelector('.control-label');
    if (label) label.textContent = moodLabels[state.mood];
  }
  
  // Выпадающие меню
  document.querySelectorAll('.dropdown__item[data-time]').forEach(item => {
    item.classList.toggle('active', item.dataset.time === state.timeOfDay);
  });
  
  document.querySelectorAll('.dropdown__item[data-mood]').forEach(item => {
    item.classList.toggle('active', item.dataset.mood === state.mood);
  });
  
  // Чекбокс автовремени
  const autoCheckbox = document.querySelector('#auto-time');
  if (autoCheckbox) {
    autoCheckbox.checked = state.autoTime;
  }
}

// Обновление кнопок в мобильном меню
function updateMobileMenuButtons() {
  document.querySelectorAll('.mobile-menu__btn[data-time]').forEach(btn => {
    btn.classList.toggle('active', btn.dataset.time === state.timeOfDay);
  });
  
  document.querySelectorAll('.mobile-menu__btn[data-mood]').forEach(btn => {
    btn.classList.toggle('active', btn.dataset.mood === state.mood);
  });
}

// Установка времени суток
function setTimeOfDay(time) {
  state.timeOfDay = time;
  state.autoTime = false;
  saveState();
  applyTheme();
}

// Установка настроения
function setMood(mood) {
  state.mood = mood;
  saveState();
  applyTheme();
}

// Переключение автовремени
function toggleAutoTime(enabled) {
  state.autoTime = enabled;
  if (enabled) {
    state.timeOfDay = getTimeOfDay();
  }
  saveState();
  applyTheme();
}

// ==========================================
// МОБИЛЬНОЕ МЕНЮ
// ==========================================

function initMobileMenu() {
  const burger = document.querySelector('.header__burger');
  const mobileMenu = document.querySelector('.mobile-menu');
  
  if (burger && mobileMenu) {
    burger.addEventListener('click', () => {
      burger.classList.toggle('active');
      mobileMenu.classList.toggle('active');
    });
    
    // Закрытие при клике на ссылку
    mobileMenu.querySelectorAll('a').forEach(link => {
      link.addEventListener('click', () => {
        burger.classList.remove('active');
        mobileMenu.classList.remove('active');
      });
    });
  }
}

// ==========================================
// ВЫПАДАЮЩИЕ МЕНЮ
// ==========================================

function initDropdowns() {
  const dropdowns = document.querySelectorAll('.dropdown');
  
  dropdowns.forEach(dropdown => {
    const btn = dropdown.querySelector('.header__control-btn');
    const menu = dropdown.querySelector('.dropdown__menu');
    
    if (btn && menu) {
      btn.addEventListener('click', (e) => {
        e.stopPropagation();
        
        // Закрыть другие меню
        dropdowns.forEach(d => {
          if (d !== dropdown) {
            d.querySelector('.dropdown__menu')?.classList.remove('active');
          }
        });
        
        menu.classList.toggle('active');
      });
    }
  });
  
  // Закрытие при клике вне меню
  document.addEventListener('click', () => {
    document.querySelectorAll('.dropdown__menu').forEach(menu => {
      menu.classList.remove('active');
    });
  });
  
  // Обработчики для элементов меню времени
  document.querySelectorAll('.dropdown__item[data-time]').forEach(item => {
    item.addEventListener('click', () => {
      setTimeOfDay(item.dataset.time);
      item.closest('.dropdown__menu').classList.remove('active');
    });
  });
  
  // Обработчики для элементов меню настроения
  document.querySelectorAll('.dropdown__item[data-mood]').forEach(item => {
    item.addEventListener('click', () => {
      setMood(item.dataset.mood);
      item.closest('.dropdown__menu').classList.remove('active');
    });
  });
  
  // Чекбокс автовремени
  const autoCheckbox = document.querySelector('#auto-time');
  if (autoCheckbox) {
    autoCheckbox.addEventListener('change', (e) => {
      toggleAutoTime(e.target.checked);
    });
  }
  
  // Кнопки в мобильном меню
  document.querySelectorAll('.mobile-menu__btn[data-time]').forEach(btn => {
    btn.addEventListener('click', () => {
      setTimeOfDay(btn.dataset.time);
    });
  });
  
  document.querySelectorAll('.mobile-menu__btn[data-mood]').forEach(btn => {
    btn.addEventListener('click', () => {
      setMood(btn.dataset.mood);
    });
  });
}

// ==========================================
// ТАБЫ
// ==========================================

function initTabs() {
  const tabsContainer = document.querySelector('.tabs');
  if (!tabsContainer) return;
  
  const buttons = tabsContainer.querySelectorAll('.tabs__btn');
  const panels = tabsContainer.querySelectorAll('.tabs__panel');
  
  buttons.forEach(btn => {
    btn.addEventListener('click', () => {
      const tabId = btn.dataset.tab;
      
      // Обновление кнопок
      buttons.forEach(b => b.classList.remove('active'));
      btn.classList.add('active');
      
      // Обновление панелей
      panels.forEach(panel => {
        panel.classList.toggle('active', panel.dataset.tab === tabId);
      });
    });
  });
}

// ==========================================
// ГАЛЕРЕЯ С ФИЛЬТРАМИ
// ==========================================

function initGalleryFilters() {
  const filterBtns = document.querySelectorAll('.gallery-filters__btn');
  const items = document.querySelectorAll('.gallery-item');
  
  if (!filterBtns.length || !items.length) return;
  
  filterBtns.forEach(btn => {
    btn.addEventListener('click', () => {
      const category = btn.dataset.category;
      
      // Обновление кнопок
      filterBtns.forEach(b => b.classList.remove('active'));
      btn.classList.add('active');
      
      // Фильтрация элементов
      items.forEach(item => {
        if (category === 'all' || item.dataset.category === category) {
          item.style.display = 'block';
          setTimeout(() => {
            item.style.opacity = '1';
            item.style.transform = 'translateY(0)';
          }, 50);
        } else {
          item.style.opacity = '0';
          item.style.transform = 'translateY(20px)';
          setTimeout(() => {
            item.style.display = 'none';
          }, 300);
        }
      });
    });
  });
}

// ==========================================
// МОДАЛЬНЫЕ ОКНА
// ==========================================

function initModals() {
  // Открытие модального окна галереи
  document.querySelectorAll('.gallery-item').forEach(item => {
    item.addEventListener('click', () => {
      const modal = document.querySelector('.modal-overlay--gallery');
      if (!modal) return;
      
      const img = item.querySelector('img');
      const title = item.querySelector('.gallery-item__title')?.textContent;
      const category = item.querySelector('.gallery-item__category')?.textContent;
      
      modal.querySelector('.modal__image img').src = img.src;
      modal.querySelector('.modal__title').textContent = title;
      modal.querySelector('.modal__category').textContent = category;
      
      openModal(modal);
    });
  });
  
  // Закрытие модальных окон
  document.querySelectorAll('.modal__close').forEach(btn => {
    btn.addEventListener('click', () => {
      const modal = btn.closest('.modal-overlay');
      closeModal(modal);
    });
  });
  
  document.querySelectorAll('.modal-overlay').forEach(modal => {
    modal.addEventListener('click', (e) => {
      if (e.target === modal) {
        closeModal(modal);
      }
    });
  });
  
  // Закрытие по Escape
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') {
      document.querySelectorAll('.modal-overlay.active').forEach(closeModal);
    }
  });
}

function openModal(modal) {
  modal.classList.add('active');
  document.body.style.overflow = 'hidden';
}

function closeModal(modal) {
  modal.classList.remove('active');
  document.body.style.overflow = '';
}

// ==========================================
// ФОРМА КОНТАКТОВ
// ==========================================

function initContactForm() {
  const form = document.querySelector('.contact-form form');
  if (!form) return;
  
  form.addEventListener('submit', async (e) => {
    e.preventDefault();
    
    const submitBtn = form.querySelector('button[type="submit"]');
    const originalText = submitBtn.innerHTML;
    
    // Показать загрузку
    submitBtn.innerHTML = `
      <svg class="animate-spin" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
        <circle cx="12" cy="12" r="10" stroke-opacity="0.25"/>
        <path d="M12 2a10 10 0 0 1 10 10" stroke-linecap="round"/>
      </svg>
      Отправка...
    `;
    submitBtn.disabled = true;
    
    // Имитация отправки
    await new Promise(resolve => setTimeout(resolve, 1500));
    
    // Сброс формы
    form.reset();
    submitBtn.innerHTML = originalText;
    submitBtn.disabled = false;
    
    // Показать модальное окно успеха
    const successModal = document.querySelector('.modal-overlay--success');
    if (successModal) {
      openModal(successModal);
    }
  });
}

// ==========================================
// SCROLL АНИМАЦИИ
// ==========================================

function initScrollAnimations() {
  const elements = document.querySelectorAll('.scroll-animate');
  
  if (!elements.length) return;
  
  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('visible');
        observer.unobserve(entry.target);
      }
    });
  }, {
    threshold: 0.1
  });
  
  elements.forEach(el => observer.observe(el));
}

// ==========================================
// АКТИВНЫЕ ССЫЛКИ В НАВИГАЦИИ
// ==========================================

function initActiveLinks() {
  const currentPath = window.location.pathname;
  const pageName = currentPath.split('/').pop() || 'index.html';
  
  document.querySelectorAll('.header__nav a, .mobile-menu a').forEach(link => {
    const href = link.getAttribute('href');
    if (href === pageName || (pageName === '' && href === 'index.html')) {
      link.classList.add('active');
    }
  });
}

// ==========================================
// АВТООБНОВЛЕНИЕ ВРЕМЕНИ
// ==========================================

function startTimeUpdater() {
  setInterval(() => {
    if (state.autoTime) {
      const newTime = getTimeOfDay();
      if (newTime !== state.timeOfDay) {
        state.timeOfDay = newTime;
        applyTheme();
      }
    }
  }, 60000); // Проверка каждую минуту
}

// ==========================================
// ИНИЦИАЛИЗАЦИЯ
// ==========================================

document.addEventListener('DOMContentLoaded', () => {
  loadState();
  applyTheme();
  
  initMobileMenu();
  initDropdowns();
  initTabs();
  initGalleryFilters();
  initModals();
  initContactForm();
  initScrollAnimations();
  initActiveLinks();
  startTimeUpdater();
});

// Добавление CSS для анимации спиннера
const style = document.createElement('style');
style.textContent = `
  @keyframes spin {
    to { transform: rotate(360deg); }
  }
  .animate-spin {
    animation: spin 1s linear infinite;
  }
`;
document.head.appendChild(style);
