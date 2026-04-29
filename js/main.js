/* ========================================
   ОПТИКА УШАЧИ — JAVASCRIPT
   ======================================== */

// === 1. МОБИЛЬНОЕ МЕНЮ ===
// Получаем элементы
const overlay = document.getElementById('overlay');
const navMenu = document.getElementById('nav-menu');
const burger = document.querySelector('.burger');

function toggleMenu() {
    const isExpanded = burger.getAttribute('aria-expanded') === 'true';
    
    if (isExpanded) {
        // Если меню открыто — закрываем его
        closeMenu();
    } else {
        // Если меню закрыто — открываем
        navMenu.style.display = 'flex';
        overlay.style.display = 'block'; // Показываем затемнение
        burger.setAttribute('aria-expanded', 'true');
    }
}

// Функция для закрытия меню (вызывается и кнопкой, и кликом по фону)
function closeMenu() {
    navMenu.style.display = 'none';
    overlay.style.display = 'none'; // Скрываем затемнение
    burger.setAttribute('aria-expanded', 'false');
}

// Слушаем клик по затемненному фону
overlay.addEventListener('click', function() {
    closeMenu();
});

// === 2. МОДАЛЬНЫЕ ОКНА ===

// Открыть основное модальное окно (форма заявки)
function openModal() {
    const modal = document.getElementById('modalOverlay');
    modal.classList.add('active');
    modal.setAttribute('aria-hidden', 'false');
    document.body.style.overflow = 'hidden';
    
    // Фокус на первое поле ввода для удобства
    setTimeout(() => {
        document.getElementById('name').focus();
    }, 100);
}

// Закрыть основное модальное окно
function closeModal() {
    const modal = document.getElementById('modalOverlay');
    modal.classList.remove('active');
    modal.setAttribute('aria-hidden', 'true');
    document.body.style.overflow = '';
}

// Закрытие основного окна при клике на темный фон
document.getElementById('modalOverlay').addEventListener('click', (e) => {
    if (e.target === document.getElementById('modalOverlay')) {
        closeModal();
    }
});

// === 3. ВАЛИДАЦИЯ И ОТПРАВКА ФОРМЫ ===

function submitForm(e) {
    e.preventDefault();
    let isValid = true;
    
    const name = document.getElementById('name');
    const phone = document.getElementById('phone');
    
    // Проверка имени
    if (!name.value.trim()) {
        name.setAttribute('aria-invalid', 'true');
        isValid = false;
    } else {
        name.setAttribute('aria-invalid', 'false');
    }
    
    // Проверка телефона
    if (!phone.value.trim()) {
        phone.setAttribute('aria-invalid', 'true');
        isValid = false;
    } else {
        phone.setAttribute('aria-invalid', 'false');
    }
    
    // Если все валидно, отправляем
    if (isValid) {
        alert('✅ Спасибо! Ваша заявка отправлена. Мы свяжемся с вами в ближайшее время.');
        closeModal();
        e.target.reset(); // Очищаем поля формы
    }
}

// Валидация в реальном времени при вводе
document.getElementById('name').addEventListener('input', function() {
    if (this.value.trim()) {
        this.setAttribute('aria-invalid', 'false');
    }
});

document.getElementById('phone').addEventListener('input', function() {
    if (this.value.trim()) {
        this.setAttribute('aria-invalid', 'false');
    }
});

// === 4. АНИМАЦИИ ПОЯВЛЕНИЯ ПРИ СКРОЛЛЕ ===

const fadeElements = document.querySelectorAll('.fade-in');

// Используем IntersectionObserver для эффективного отслеживания
const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.classList.add('visible');
            observer.unobserve(entry.target); // Перестаем следить после появления
        }
    });
}, { 
    threshold: 0.1, 
    rootMargin: '0px 0px -50px 0px' 
});

// Наблюдаем за каждым элементом с классом fade-in
fadeElements.forEach(el => observer.observe(el));

// === 5. ПЛАВНАЯ ПРОКРУТКА К СЕКЦИЯМ ===

document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function(e) {
        e.preventDefault();
        const target = document.querySelector(this.getAttribute('href'));
        if (target) {
            // Учитываем высоту шапки, чтобы контент не обрезался
            const headerHeight = document.querySelector('header').offsetHeight;
            const top = target.getBoundingClientRect().top + window.pageYOffset - headerHeight;
            window.scrollTo({ top: top, behavior: 'smooth' });
        }
    });
});

// === 6. СТАТЬИ В МОДАЛЬНЫХ ОКНАХ ===

const articles = {
    progressive: { 
        title: '👓 Прогрессивные очки', 
        content: '<p>С возрастом хрусталик глаза теряет эластичность, и человеку становится сложно фокусироваться на близких объектах. Прогрессивные линзы — это современное решение, которое позволяет видеть чётко на всех расстояниях в одной паре очков.</p><br><p><strong>Преимущества:</strong><br>• Одна пара очков для дали, компьютера и чтения<br>• Плавный переход диоптрий без видимых границ<br>• Эстетичный внешний вид как у обычных очков</p><br><p>Подобрать прогрессивные очки можно только после консультации с врачом-офтальмологом.</p>' 
    },
    lenses: { 
        title: '👁️ Как подобрать контактные линзы', 
        content: '<p>Контактные линзы — это медицинское изделие, которое должен подбирать специалист. При подборе учитывают: кривизну роговицы, диаметр линзы, материал, режим ношения и состояние слёзной плёнки.</p><br><p><strong>Типы линз:</strong><br>• <strong>Мягкие:</strong> гидрогелевые и силикон-гидрогелевые (высокая кислородопроницаемость)<br>• <strong>Жёсткие:</strong> для коррекции астигматизма и кератоконуса</p><br><p><strong>Режимы замены:</strong> однодневные, двухнедельные, месячные, квартальные.</p><br><p>В нашем магазине вы можете пройти бесплатный подбор линз при покупке первой упаковки.</p>' 
    },
    checkup: { 
        title: '👓 Как подобрать очки', 
        content: '<p>Правильный подбор очков — залог комфортного зрения и здоровья глаз.</p><br><p><strong>Основные правила:</strong><br>• Оправа должна соответствовать форме лица<br>• Очки не должны давить на переносицу и виски<br>• Расстояние от глаз до линз — 12-14 мм<br>• Примеряйте очки при хорошем освещении</p><br><p><strong>Подбор по форме лица:</strong><br>• Круглое лицо — прямоугольные и квадратные оправы<br>• Овальное лицо — подходят любые формы<br>• Квадратное лицо — круглые и овальные оправы<br>• Треугольное лицо — оправы с акцентом на верхнюю часть</p><br><p>Наши специалисты помогут подобрать идеальную оправу именно для вас!</p>' 
    },
    care: {
        title: '🧼 Как ухаживать за очками',
        content: '<p>Правильный уход за очками продлевает срок их службы и обеспечивает комфортное ношение.</p><br><p><strong>Основные правила:</strong><br>• Мойте очки теплой водой с мягким мылом<br>• Протирайте специальной салфеткой из микрофибры<br>• Храните в футляре, когда не носите<br>• Не оставляйте в машине на солнце<br>• Регулярно подтягивайте винты</p><br><p><strong>Чего избегать:</strong><br>• Не используйте одежду для протирания<br>• Не кладите линзами вниз<br>• Не протирайте сухими (сначала смочите)</p>'
    },
    astigmatism: {
        title: '👁️ Что такое астигматизм',
        content: '<p>Астигматизм — это нарушение зрения, при котором роговица или хрусталик имеют неправильную форму, что приводит к нечеткому изображению.</p><br><p><strong>Симптомы:</strong><br>• Размытое зрение на всех расстояниях<br>• Быстрая утомляемость глаз<br>• Головные боли<br>• Прищуривание для лучшей фокусировки</p><br><p><strong>Коррекция:</strong><br>• Специальные торические линзы<br>• Очки с цилиндрическими линзами<br>• В некоторых случаях — лазерная коррекция</p><br><p>Диагностика астигматизма проводится при подборе очков по рецепту.</p>'
    },
    vitamins: {
        title: '🥕 Витамины для глаз',
        content: '<p>Здоровое питание и витамины играют важную роль в сохранении зрения.</p><br><p><strong>Основные витамины:</strong><br>• <strong>Витамин A:</strong> морковь, тыква, печень (улучшает ночное зрение)<br>• <strong>Витамин C:</strong> цитрусовые, болгарский перец (антиоксидант)<br>• <strong>Витамин E:</strong> орехи, семена (защищает клетки глаз)<br>• <strong>Омега-3:</strong> рыба, льняное масло (увлажняет глаза)</p><br><p><strong>Минералы:</strong><br>• Цинк — помогает усвоению витамина A<br>• Лютеин и зеаксантин — защищают сетчатку</p><br><p>Также полезны специальные витаминные комплексы для глаз.</p>'
    }
};

function openArticle(id) {
    const article = articles[id];
    if (article) {
        document.getElementById('article-title').textContent = article.title;
        document.getElementById('article-content').innerHTML = article.content;
        const modal = document.getElementById('articleModal');
        modal.classList.add('active');
        modal.setAttribute('aria-hidden', 'false');
        document.body.style.overflow = 'hidden';
    }
}

function closeArticle() {
    const modal = document.getElementById('articleModal');
    modal.classList.remove('active');
    modal.setAttribute('aria-hidden', 'true');
    document.body.style.overflow = '';
}

// Закрытие статьи при клике на темный фон
document.getElementById('articleModal').addEventListener('click', (e) => {
    if (e.target === document.getElementById('articleModal')) {
        closeArticle();
    }
});

// === 7. КЛАВИАТУРНАЯ НАВИГАЦИЯ ===

// Закрытие всех окон по Escape
document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') {
        closeModal();
        closeArticle();
    }
});