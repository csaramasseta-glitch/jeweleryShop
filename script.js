// Плавный скролл
document.querySelectorAll('.scroll-to').forEach(btn => {
    btn.addEventListener('click', () => {
        const target = btn.getAttribute('data-target');
        const el = document.querySelector(target);
        if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    });
});

// Переключение темы
const themeToggle = document.getElementById('themeToggle');
function setTheme(mode) {
    document.body.classList.remove('light');
    if (mode === 'light') document.body.classList.add('light');
    localStorage.setItem('theme-mode', mode);
}
const savedTheme = localStorage.getItem('theme-mode');
if (savedTheme) setTheme(savedTheme);
if (themeToggle) {
    themeToggle.addEventListener('click', () => {
        const mode = document.body.classList.contains('light') ? 'dark' : 'light';
        setTheme(mode);
    });
}

// Открытие/закрытие модалок
const modalTriggers = document.querySelectorAll('[data-open-modal]');
const modals = document.querySelectorAll('.modal');

modalTriggers.forEach(btn => {
    btn.addEventListener('click', () => {
        const id = btn.getAttribute('data-open-modal');
        const modal = document.getElementById(id);
        if (modal) modal.classList.add('open');
    });
});

modals.forEach(modal => {
    modal.addEventListener('click', e => {
        if (e.target.hasAttribute('data-close-modal') || e.target.classList.contains('modal')) {
            modal.classList.remove('open');
        }
    });
});

// Фильтрация карточек по категории
const chips = document.querySelectorAll('.chip');
const cards = document.querySelectorAll('.jewelry-card');

chips.forEach(chip => {
    chip.addEventListener('click', () => {
        const filter = chip.getAttribute('data-filter');
        chips.forEach(c => c.classList.remove('chip-active'));
        chip.classList.add('chip-active');

        cards.forEach(card => {
            const category = card.getAttribute('data-category');
            card.style.display =
                filter === 'all' || filter === category ? 'flex' : 'none';
        });
    });
});

// Фильтр по цене
const priceRange = document.getElementById('priceRange');
const priceRangeValue = document.getElementById('priceRangeValue');

if (priceRange && priceRangeValue) {
    const updatePriceFilter = () => {
        const maxPrice = Number(priceRange.value);
        priceRangeValue.textContent = `до ${maxPrice} тыс ₽`;

        cards.forEach(card => {
            const price = Number(card.getAttribute('data-price'));
            if (price <= maxPrice) {
                if (card.style.display !== 'none') card.style.display = 'flex';
            } else {
                card.style.display = 'none';
            }
        });

        // сохраним комбинацию фильтров? упрощённо только диапазон
        localStorage.setItem('maxPrice', maxPrice.toString());
    };

    priceRange.addEventListener('input', updatePriceFilter);

    // восстановление сохранённого диапазона
    const savedMax = localStorage.getItem('maxPrice');
    if (savedMax) {
        priceRange.value = savedMax;
        updatePriceFilter();
    } else {
        updatePriceFilter();
    }
}

// Избранное
const favButtons = document.querySelectorAll('.fav-btn');
const favCount = document.getElementById('favCount');
const favoritesToggle = document.getElementById('favoritesToggle');

// хранение избранного в localStorage
let favorites = JSON.parse(localStorage.getItem('jewelryFavorites') || '[]');

function syncFavUI() {
    let count = 0;
    favButtons.forEach(btn => {
        const card = btn.closest('.jewelry-card');
        const title = card.querySelector('h3').textContent;
        if (favorites.includes(title)) {
            btn.classList.add('active');
            btn.textContent = '★';
            count++;
        } else {
            btn.classList.remove('active');
            btn.textContent = '♡';
        }
    });
    if (favCount) favCount.textContent = String(count);
}

favButtons.forEach(btn => {
    btn.addEventListener('click', () => {
        const card = btn.closest('.jewelry-card');
        const title = card.querySelector('h3').textContent;
        const index = favorites.indexOf(title);
        if (index >= 0) {
            favorites.splice(index, 1);
        } else {
            favorites.push(title);
        }
        localStorage.setItem('jewelryFavorites', JSON.stringify(favorites));
        syncFavUI();
    });
});

syncFavUI();

// Быстрый просмотр товара
const quickViewModal = document.getElementById('quickViewModal');
const quickViewTitle = document.getElementById('quickViewTitle');
const quickViewText = document.getElementById('quickViewText');

document.querySelectorAll('[data-open-modal="quickViewModal"]').forEach(btn => {
    btn.addEventListener('click', () => {
        const productName = btn.getAttribute('data-product') || 'Украшение';
        if (quickViewTitle && quickViewText) {
            quickViewTitle.textContent = productName;
            quickViewText.textContent =
                `Детальная информация о украшении «${productName}»: материалы, камни, размеры и варианты гравировки.`;
        }
    });
});

// Аккордеон можно было бы добавить, но у нас уже табы; оставим вкладки

// Табы
const tabButtons = document.querySelectorAll('.tab-btn');
const tabPanes = document.querySelectorAll('.tab-pane');

tabButtons.forEach(btn => {
    btn.addEventListener('click', () => {
        const tabId = btn.getAttribute('data-tab');
        tabButtons.forEach(b => b.classList.remove('active'));
        btn.classList.add('active');

        tabPanes.forEach(pane => {
            pane.classList.toggle('active', pane.id === tabId);
        });
    });
});

// Анимация статистики
const statNumbers = document.querySelectorAll('.stat-number');

function animateCounters() {
    statNumbers.forEach(el => {
        const target = parseFloat(el.getAttribute('data-counter'));
        const isFloat = !Number.isInteger(target);
        const duration = 1200;
        const startTime = performance.now();

        function tick(now) {
            const progress = Math.min((now - startTime) / duration, 1);
            const current = target * progress;
            el.textContent = isFloat ? current.toFixed(2) : Math.round(current);
            if (progress < 1) requestAnimationFrame(tick);
        }

        requestAnimationFrame(tick);
    });
}
window.addEventListener('load', animateCounters);

// Строка поиска
const searchToggle = document.getElementById('searchToggle');
const searchBar = document.getElementById('searchBar');
const searchInput = document.getElementById('searchInput');
const searchSuggestions = document.getElementById('searchSuggestions');
const searchBtn = document.getElementById('searchBtn');

if (searchToggle && searchBar) {
    searchToggle.addEventListener('click', () => {
        const isOpen = searchBar.classList.toggle('open');
        if (isOpen && searchInput) searchInput.focus();
    });
}

const sampleQueries = [
    'кольцо сапфир полярная звезда',
    'обручальные кольца гравировка',
    'серьги с бриллиантами',
    'колье северное сияние',
];

if (searchInput && searchSuggestions) {
    searchInput.addEventListener('input', () => {
        const value = searchInput.value.trim().toLowerCase();
        if (!value) {
            searchSuggestions.style.display = 'none';
            return;
        }
        const matches = sampleQueries.filter(q => q.indexOf(value) !== -1);
        if (matches.length === 0) {
            searchSuggestions.style.display = 'none';
            return;
        }
        searchSuggestions.style.display = 'block';
        searchSuggestions.innerHTML =
            'Подсказки: ' + matches.map(m => `<span>${m}</span>`).join(' • ');
    });
}

if (searchBtn && searchInput) {
    searchBtn.addEventListener('click', () => {
        const value = searchInput.value.trim();
        if (!value) return;
        alert(`Поиск по запросу: "${value}" (демо)`);
    });
}

// Имитация отправки форм
function handleFormSubmit(form, messageElement) {
    form.addEventListener('submit', e => {
        e.preventDefault();
        messageElement.textContent = 'Заявка отправлена! Мы свяжемся с вами в ближайшее время.';
        form.reset();
        setTimeout(() => {
            messageElement.textContent = '';
        }, 4000);
    });
}

const visitForm = document.getElementById('visitForm');
const visitMessage = document.getElementById('visitMessage');
if (visitForm && visitMessage) handleFormSubmit(visitForm, visitMessage);

const visitQuickForm = document.getElementById('visitQuickForm');
const visitQuickMessage = document.getElementById('visitQuickMessage');
if (visitQuickForm && visitQuickMessage) handleFormSubmit(visitQuickForm, visitQuickMessage);

const customForm = document.getElementById('customForm');
const customMessage = document.getElementById('customMessage');
if (customForm && customMessage) handleFormSubmit(customForm, customMessage);

// Показ избранного (демо-режим)
if (favoritesToggle) {
    favoritesToggle.addEventListener('click', () => {
        if (!favorites.length) {
            alert('В избранном пока пусто.');
            return;
        }
        alert('В избранном: \n- ' + favorites.join('\n- '));
    });
}
