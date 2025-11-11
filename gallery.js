// Адаптивная галерея изображений
document.addEventListener('DOMContentLoaded', function () {
    'use strict';
    
    // Конфигурация галереи
    const galleryConfig = {
        images: [
            {
                src: '5228686056964689868.jpg',
                title: 'Изображение 1',
                description: 'Красивое изображение из коллекции'
            },
            {
                src: '5228686056964689869.jpg',
                title: 'Изображение 2',
                description: 'Красивое изображение из коллекции'
            },
            {
                src: '5228686056964689870.jpg',
                title: 'Изображение 3',
                description: 'Красивое изображение из коллекции'
            },
            {
                src: 'Discovering Impressionism - Arts & Collections.jpg',
                title: 'Discovering Impressionism',
                description: 'Исследование импрессионизма в искусстве'
            },
            {
                src: 'SAM_0040.JPG',
                title: 'Фотография SAM_0040',
                description: 'Фотография из коллекции'
            },
            {
                src: 'Альфред Сислей — биография Альфреда Сислея, картины, периоды и суть творчества, портрет живописца_ Роль Альфреда Сислея в развитии импрессионизма и живописи а целом.jpg',
                title: 'Альфред Сислей',
                description: 'Биография и творчество Альфреда Сислея - одного из основателей импрессионизма'
            },
            {
                src: 'Как за 5 минут стать знатоком живописи и научиться отличать Моне от Мане.jpg',
                title: 'Моне и Мане',
                description: 'Как отличить Моне от Мане - краткое руководство по живописи'
            },
            {
                src: 'Клод Моне _Японский мостик_.jpg',
                title: 'Японский мостик',
                description: 'Знаменитая картина Клода Моне "Японский мостик"'
            }
        ],
        slidesPerView: {
            desktop: 3,
            tablet: 2,
            mobile: 1
        }
    };
    
    // Элементы DOM
    const sliderContainer = document.getElementById('sliderContainer');
    const prevBtn = document.getElementById('prevBtn');
    const nextBtn = document.getElementById('nextBtn');
    const currentPageElement = document.getElementById('currentPage');
    const totalPagesElement = document.getElementById('totalPages');
    const pagerDotsContainer = document.getElementById('pagerDots');
    
    // Состояние слайдера
    let currentSlide = 0;
    let slidesPerView = 3;
    let totalSlides = galleryConfig.images.length;
    let maxSlide = 0;
    let isAnimating = false;
    
    // Инициализация галереи
    function initGallery() {
        updateSlidesPerView();
        createSlides();
        updatePager();
        setupEventListeners();
        updateSliderPosition();
        setupResizeHandler();
    }
    
    // Определение количества слайдов на экране в зависимости от размера экрана
    function updateSlidesPerView() {
        const width = window.innerWidth;
        
        if (width <= 480) {
            slidesPerView = galleryConfig.slidesPerView.mobile;
        } else if (width <= 768) {
            slidesPerView = galleryConfig.slidesPerView.tablet;
        } else {
            slidesPerView = galleryConfig.slidesPerView.desktop;
        }
        
        maxSlide = Math.max(0, totalSlides - slidesPerView);
        
        // Корректируем текущий слайд если необходимо
        if (currentSlide > maxSlide) {
            currentSlide = maxSlide;
        }
    }
    
    // Создание слайдов
    function createSlides() {
        const slidesHTML = galleryConfig.images.map((image, index) => `
            <div class="slide" data-slide="${index}">
                <img src="${image.src}" alt="${image.title}" loading="${index < slidesPerView ? 'eager' : 'lazy'}">
                <div class="slide-overlay">
                    <div class="slide-title">${image.title}</div>
                    <div class="slide-description">${image.description}</div>
                </div>
            </div>
        `).join('');
        
        sliderContainer.innerHTML = slidesHTML;
        updateSlideWidths();
    }
    
    // Обновление ширины слайдов
    function updateSlideWidths() {
        const slides = sliderContainer.querySelectorAll('.slide');
        const slideWidth = 100 / slidesPerView;
        
        slides.forEach(slide => {
            slide.style.minWidth = `${slideWidth}%`;
        });
    }
    
    // Настройка обработчиков событий
    function setupEventListeners() {
        prevBtn.addEventListener('click', prevSlide);
        nextBtn.addEventListener('click', nextSlide);
        
        // Свайп для мобильных устройств
        let startX = 0;
        let startY = 0;
        let endX = 0;
        let endY = 0;
        
        sliderContainer.addEventListener('touchstart', function(e) {
            startX = e.touches[0].clientX;
            startY = e.touches[0].clientY;
        }, { passive: true });
        
        sliderContainer.addEventListener('touchend', function(e) {
            endX = e.changedTouches[0].clientX;
            endY = e.changedTouches[0].clientY;
            handleSwipe();
        }, { passive: true });
        
        function handleSwipe() {
            const deltaX = startX - endX;
            const deltaY = startY - endY;
            
            // Проверяем, что это горизонтальный свайп
            if (Math.abs(deltaX) > Math.abs(deltaY) && Math.abs(deltaX) > 50) {
                if (deltaX > 0) {
                    nextSlide();
                } else {
                    prevSlide();
                }
            }
        }
        
        // Клавиатурная навигация
        document.addEventListener('keydown', function(e) {
            if (e.key === 'ArrowLeft') {
                prevSlide();
            } else if (e.key === 'ArrowRight') {
                nextSlide();
            }
        });
    }
    
    // Обработчик изменения размера окна
    function setupResizeHandler() {
        let resizeTimeout;
        window.addEventListener('resize', function() {
            clearTimeout(resizeTimeout);
            resizeTimeout = setTimeout(function() {
                const oldSlidesPerView = slidesPerView;
                updateSlidesPerView();
                
                if (oldSlidesPerView !== slidesPerView) {
                    updateSlideWidths();
                    updatePager();
                    updateSliderPosition();
                }
            }, 150);
        });
    }
    
    // Переход к предыдущему слайду
    function prevSlide() {
        if (isAnimating || currentSlide <= 0) return;
        
        isAnimating = true;
        currentSlide--;
        updateSliderPosition();
        updatePager();
        
        setTimeout(() => {
            isAnimating = false;
        }, 400);
    }
    
    // Переход к следующему слайду
    function nextSlide() {
        if (isAnimating || currentSlide >= maxSlide) return;
        
        isAnimating = true;
        currentSlide++;
        updateSliderPosition();
        updatePager();
        
        setTimeout(() => {
            isAnimating = false;
        }, 400);
    }
    
    // Переход к определенному слайду
    function goToSlide(slideIndex) {
        if (isAnimating || slideIndex === currentSlide || slideIndex < 0 || slideIndex > maxSlide) return;
        
        isAnimating = true;
        currentSlide = slideIndex;
        updateSliderPosition();
        updatePager();
        
        setTimeout(() => {
            isAnimating = false;
        }, 400);
    }
    
    // Обновление позиции слайдера
    function updateSliderPosition() {
        const translateX = -(currentSlide * 100) / slidesPerView;
        sliderContainer.style.transform = `translateX(${translateX}%)`;
        updateNavigationButtons();
    }
    
    // Обновление состояния кнопок навигации
    function updateNavigationButtons() {
        prevBtn.disabled = currentSlide <= 0;
        nextBtn.disabled = currentSlide >= maxSlide;
    }
    
    // Обновление пейджера
    function updatePager() {
        const totalPages = maxSlide + 1;
        const currentPage = currentSlide + 1;
        
        currentPageElement.textContent = currentPage;
        totalPagesElement.textContent = totalPages;
        
        updatePagerDots(totalPages, currentPage);
    }
    
    // Обновление точек пейджера
    function updatePagerDots(totalPages, currentPage) {
        pagerDotsContainer.innerHTML = '';
        
        for (let i = 1; i <= totalPages; i++) {
            const dot = document.createElement('button');
            dot.className = `pager-dot ${i === currentPage ? 'active' : ''}`;
            dot.setAttribute('aria-label', `Перейти на страницу ${i}`);
            dot.addEventListener('click', () => goToSlide(i - 1));
            pagerDotsContainer.appendChild(dot);
        }
    }
    
    // Предзагрузка изображений для улучшения производительности
    function preloadImages() {
        galleryConfig.images.forEach((image, index) => {
            if (index >= slidesPerView) {
                const img = new Image();
                img.src = image.src;
            }
        });
    }
    
    // Запуск галереи
    initGallery();
    
    // Предзагрузка изображений с задержкой
    setTimeout(preloadImages, 1000);
    
    // Автопрокрутка (опционально, можно включить)
    // setInterval(function() {
    //     if (currentSlide >= maxSlide) {
    //         goToSlide(0);
    //     } else {
    //         nextSlide();
    //     }
    // }, 5000);
});