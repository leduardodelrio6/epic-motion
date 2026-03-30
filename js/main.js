/**
 * EPIC MOTION - Landing Page JavaScript
 * High Performance & Accessibility Features
 * - Dark/Light Mode Toggle
 * - Smooth Scroll Navigation
 * - Lazy Loading Images
 * - Scroll Animations (Intersection Observer)
 * - Mobile Menu
 * - Navbar Hide on Scroll
 */

'use strict';

// ===================================
// Configuration
// ===================================

const CONFIG = {
    themeKey: 'epic-motion-theme',
    scrollThreshold: 100,
    animationDelay: 100,
    observerOptions: {
        root: null,
        rootMargin: '0px',
        threshold: 0.1
    }
};

// ===================================
// Theme Management (Dark/Light Mode)
// ===================================

class ThemeManager {
    constructor() {
        this.themeToggle = document.querySelector('.theme-toggle');
        this.iconDark = document.querySelector('.theme-icon-dark');
        this.iconLight = document.querySelector('.theme-icon-light');
        this.currentTheme = this.getStoredTheme();

        this.init();
    }

    init() {
        // Apply stored theme
        this.applyTheme(this.currentTheme);

        // Event listener
        if (this.themeToggle) {
            this.themeToggle.addEventListener('click', () => this.toggleTheme());
        }

        // Listen to system theme changes
        const mediaQuery = window.matchMedia('(prefers-color-scheme: dark)');
        mediaQuery.addEventListener('change', (e) => {
            if (!localStorage.getItem(CONFIG.themeKey)) {
                this.applyTheme(e.matches ? 'dark' : 'light');
            }
        });
    }

    getStoredTheme() {
        const stored = localStorage.getItem(CONFIG.themeKey);
        if (stored) return stored;

        // Check system preference
        return window.matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light';
    }

    applyTheme(theme) {
        this.currentTheme = theme;
        document.body.classList.toggle('light-mode', theme === 'light');

        // Update icons
        if (this.iconDark && this.iconLight) {
            this.iconDark.style.display = theme === 'dark' ? 'block' : 'none';
            this.iconLight.style.display = theme === 'light' ? 'block' : 'none';
        }

        // Update aria-label
        if (this.themeToggle) {
            const label = theme === 'dark' ? 'Cambiar a modo claro' : 'Cambiar a modo oscuro';
            this.themeToggle.setAttribute('aria-label', label);
        }

        // Store preference
        localStorage.setItem(CONFIG.themeKey, theme);
    }

    toggleTheme() {
        const newTheme = this.currentTheme === 'dark' ? 'light' : 'dark';
        this.applyTheme(newTheme);

        // Add subtle animation
        this.themeToggle.style.transform = 'rotate(360deg)';
        setTimeout(() => {
            this.themeToggle.style.transform = '';
        }, 300);
    }
}

// ===================================
// Mobile Menu
// ===================================

class MobileMenu {
    constructor() {
        this.menuToggle = document.querySelector('.menu-toggle');
        this.mobileMenu = document.querySelector('#mobile-menu');
        this.navLinks = document.querySelectorAll('.nav-link');
        this.isOpen = false;

        this.init();
    }

    init() {
        if (!this.menuToggle || !this.mobileMenu) return;

        // Toggle menu
        this.menuToggle.addEventListener('click', () => this.toggleMenu());

        // Close menu when clicking nav links
        this.navLinks.forEach(link => {
            link.addEventListener('click', () => this.closeMenu());
        });

        // Close menu on escape key
        document.addEventListener('keydown', (e) => {
            if (e.key === 'Escape' && this.isOpen) {
                this.closeMenu();
            }
        });
    }

    toggleMenu() {
        this.isOpen = !this.isOpen;

        if (this.isOpen) {
            this.openMenu();
        } else {
            this.closeMenu();
        }
    }

    openMenu() {
        this.isOpen = true;
        this.mobileMenu.classList.add('open');
        this.menuToggle.setAttribute('aria-expanded', 'true');

        // Prevent body scroll
        document.body.style.overflow = 'hidden';
    }

    closeMenu() {
        this.isOpen = false;
        this.mobileMenu.classList.remove('open');
        this.menuToggle.setAttribute('aria-expanded', 'false');

        // Restore body scroll
        document.body.style.overflow = '';
    }
}

// ===================================
// Navbar Scroll Behavior
// ===================================

class NavbarScroll {
    constructor() {
        this.navbar = document.querySelector('.navbar');
        this.lastScrollTop = 0;
        this.scrollThreshold = CONFIG.scrollThreshold;
        this.hoverZoneHeight = 100; // pixels from top to trigger navbar
        this.isDesktop = window.innerWidth >= 768;
        this.mouseInTopZone = false;

        this.init();
    }

    init() {
        if (!this.navbar) return;

        // Scroll behavior (mobile and desktop)
        window.addEventListener('scroll', () => this.handleScroll(), { passive: true });

        // Mouse hover behavior (desktop only)
        document.addEventListener('mousemove', (e) => this.handleMouseMove(e), { passive: true });

        // Update isDesktop on resize
        window.addEventListener('resize', () => {
            this.isDesktop = window.innerWidth >= 768;
        }, { passive: true });
    }

    handleScroll() {
        const scrollTop = window.pageYOffset || document.documentElement.scrollTop;

        // If mouse is in top zone on desktop, don't hide navbar
        if (this.isDesktop && this.mouseInTopZone) {
            this.navbar.classList.remove('hidden');
            this.lastScrollTop = scrollTop <= 0 ? 0 : scrollTop;
            return;
        }

        // Hide navbar on scroll down, show on scroll up
        if (scrollTop > this.lastScrollTop && scrollTop > this.scrollThreshold) {
            // Scrolling down
            this.navbar.classList.add('hidden');
        } else {
            // Scrolling up
            this.navbar.classList.remove('hidden');
        }

        this.lastScrollTop = scrollTop <= 0 ? 0 : scrollTop;
    }

    handleMouseMove(e) {
        // Only apply on desktop
        if (!this.isDesktop) return;

        const scrollTop = window.pageYOffset || document.documentElement.scrollTop;

        // Check if mouse is in top zone
        if (e.clientY <= this.hoverZoneHeight) {
            this.mouseInTopZone = true;
            this.navbar.classList.remove('hidden');
        } else {
            this.mouseInTopZone = false;

            // If we've scrolled down, hide navbar when mouse leaves top zone
            if (scrollTop > this.scrollThreshold) {
                this.navbar.classList.add('hidden');
            }
        }
    }
}

// ===================================
// Active Navigation Link
// ===================================

class ActiveNav {
    constructor() {
        this.navLinks = document.querySelectorAll('.nav-link');
        this.sections = document.querySelectorAll('section[id]');

        this.init();
    }

    init() {
        if (this.sections.length === 0) return;

        const observer = new IntersectionObserver(
            (entries) => this.handleIntersection(entries),
            {
                rootMargin: '-50% 0px -50% 0px'
            }
        );

        this.sections.forEach(section => observer.observe(section));
    }

    handleIntersection(entries) {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                const id = entry.target.getAttribute('id');
                this.updateActiveLink(id);
            }
        });
    }

    updateActiveLink(sectionId) {
        this.navLinks.forEach(link => {
            link.classList.remove('active');

            if (link.getAttribute('href') === `#${sectionId}`) {
                link.classList.add('active');
            }
        });
    }
}

// ===================================
// Smooth Scroll
// ===================================

class SmoothScroll {
    constructor() {
        this.init();
    }

    init() {
        // Handle all anchor links
        document.querySelectorAll('a[href^="#"]').forEach(anchor => {
            anchor.addEventListener('click', (e) => {
                const href = anchor.getAttribute('href');

                // Skip if it's just "#"
                if (href === '#') return;

                e.preventDefault();

                const target = document.querySelector(href);
                if (target) {
                    const navbarHeight = document.querySelector('.navbar')?.offsetHeight || 0;
                    const targetPosition = target.offsetTop - navbarHeight;

                    window.scrollTo({
                        top: targetPosition,
                        behavior: 'smooth'
                    });

                    // Update focus for accessibility
                    target.setAttribute('tabindex', '-1');
                    target.focus();
                }
            });
        });
    }
}

// ===================================
// Lazy Loading Images
// ===================================

class LazyLoader {
    constructor() {
        this.images = document.querySelectorAll('img[loading="lazy"]');
        this.init();
    }

    init() {
        // Check if browser supports native lazy loading
        if ('loading' in HTMLImageElement.prototype) {
            // Native lazy loading supported
            this.images.forEach(img => {
                img.addEventListener('load', () => {
                    img.classList.add('loaded');
                });
            });
        } else {
            // Fallback to Intersection Observer
            this.useFallback();
        }
    }

    useFallback() {
        const imageObserver = new IntersectionObserver(
            (entries, observer) => {
                entries.forEach(entry => {
                    if (entry.isIntersecting) {
                        const img = entry.target;
                        img.src = img.dataset.src || img.src;
                        img.classList.add('loaded');
                        observer.unobserve(img);
                    }
                });
            },
            CONFIG.observerOptions
        );

        this.images.forEach(img => imageObserver.observe(img));
    }
}

// ===================================
// Scroll Animations (Fade In/Up)
// ===================================

class ScrollAnimations {
    constructor() {
        this.animatedElements = document.querySelectorAll(
            '.estilo-card, .gallery-item'
        );
        this.init();
    }

    init() {
        if (this.animatedElements.length === 0) return;

        // Add initial styles
        this.animatedElements.forEach((el, index) => {
            el.style.opacity = '0';
            el.style.transform = 'translateY(30px)';
            el.style.transition = `opacity 0.6s ease-out ${index * 0.1}s, transform 0.6s ease-out ${index * 0.1}s`;
        });

        const observer = new IntersectionObserver(
            (entries) => this.handleIntersection(entries),
            {
                ...CONFIG.observerOptions,
                threshold: 0.2
            }
        );

        this.animatedElements.forEach(el => observer.observe(el));
    }

    handleIntersection(entries) {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.style.opacity = '1';
                entry.target.style.transform = 'translateY(0)';
            }
        });
    }
}

// ===================================
// Las 3 Cs Section Animation
// ===================================

class ThreeCsAnimation {
    constructor() {
        this.section = document.querySelector('.tres-cs-section');
        this.title = document.querySelector('.tres-cs-section .section-title');
        this.cards = document.querySelectorAll('.tres-cs-section .value-card');

        this.init();
    }

    init() {
        if (!this.section) return;

        const observer = new IntersectionObserver(
            (entries) => this.handleIntersection(entries),
            {
                root: null,
                rootMargin: '-100px',
                threshold: 0.2
            }
        );

        // Observe title
        if (this.title) {
            observer.observe(this.title);
        }

        // Observe each card
        this.cards.forEach(card => {
            observer.observe(card);
        });
    }

    handleIntersection(entries) {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('animate-in');
                // Unobserve after animation to prevent re-triggering
                entry.target.observer?.unobserve(entry.target);
            }
        });
    }
}

// ===================================
// Nosotros Section Animation
// ===================================

class NosotrosAnimation {
    constructor() {
        this.section = document.querySelector('.nosotros-section');
        this.title = document.querySelector('.nosotros-section .section-title');
        this.titleHighlight = document.querySelector('.nosotros-section .title-highlight');
        this.titleLight = document.querySelector('.nosotros-section .title-light');
        this.content = document.querySelector('.nosotros-content');
        this.leadText = document.querySelector('.nosotros-content .lead-text');
        this.benefitsList = document.querySelectorAll('.nosotros-content .benefits-list li');
        this.button = document.querySelector('.nosotros-content .btn');
        this.hasTyped = false;

        this.init();
    }

    init() {
        if (!this.section) return;

        // Store original text for title
        if (this.titleHighlight) {
            this.titleHighlight.dataset.text = this.titleHighlight.textContent;
            this.titleHighlight.textContent = '';
        }
        if (this.titleLight) {
            this.titleLight.dataset.text = this.titleLight.textContent;
            this.titleLight.textContent = '';
        }

        // Store original text for lead paragraph
        if (this.leadText) {
            this.leadText.dataset.text = this.leadText.textContent;
            this.leadText.textContent = '';
        }

        // Store original text for each benefit item
        this.benefitsList.forEach(li => {
            const textSpan = li.querySelector('span');
            if (textSpan) {
                li.dataset.text = textSpan.textContent;
                textSpan.textContent = '';
            }
        });

        const observer = new IntersectionObserver(
            (entries) => this.handleIntersection(entries),
            {
                root: null,
                rootMargin: '-100px',
                threshold: 0.2
            }
        );

        // Observe title
        if (this.title) {
            observer.observe(this.title);
        }
    }

    handleIntersection(entries) {
        entries.forEach(entry => {
            if (entry.isIntersecting && entry.target === this.title && !this.hasTyped) {
                this.hasTyped = true;
                entry.target.classList.add('animate-in');
                if (this.content) {
                    this.content.classList.add('animate-in');
                }
                this.startTypewriter();
            }
        });
    }

    async startTypewriter() {
        // Type title first line (DALE A TU HIJO)
        if (this.titleHighlight) {
            await this.typeText(this.titleHighlight, this.titleHighlight.dataset.text, 60);
            this.titleHighlight.classList.add('typing-complete');
        }

        // Pause between title lines
        await this.sleep(200);

        // Type title second line (EL MEJOR INICIO)
        if (this.titleLight) {
            await this.typeText(this.titleLight, this.titleLight.dataset.text, 60);
            this.titleLight.classList.add('typing-complete');
        }

        // Pause before lead text
        await this.sleep(400);

        // Type lead paragraph
        if (this.leadText) {
            await this.typeText(this.leadText, this.leadText.dataset.text, 30);
            this.leadText.classList.add('typing-complete');
        }

        // Pause before benefits list
        await this.sleep(300);

        // Type each benefit item
        for (let i = 0; i < this.benefitsList.length; i++) {
            const li = this.benefitsList[i];
            const textSpan = li.querySelector('span');
            const checkIcon = li.querySelector('.check-icon');

            if (textSpan && li.dataset.text) {
                li.classList.add('typing');
                await this.typeText(textSpan, li.dataset.text, 25);
                li.classList.remove('typing');
                li.classList.add('typing-complete');

                // Pause before showing check icon
                await this.sleep(200);

                // Show check icon with animation
                if (checkIcon) {
                    checkIcon.classList.add('check-visible');
                }

                // Small pause before next item
                await this.sleep(250);
            }
        }

        // Show button with fade in
        await this.sleep(300);
        if (this.button) {
            this.button.classList.add('show');
        }
    }

    typeText(element, text, speed) {
        return new Promise((resolve) => {
            let index = 0;
            const interval = setInterval(() => {
                if (index < text.length) {
                    element.textContent += text.charAt(index);
                    index++;
                } else {
                    clearInterval(interval);
                    resolve();
                }
            }, speed);
        });
    }

    sleep(ms) {
        return new Promise(resolve => setTimeout(resolve, ms));
    }
}

// ===================================
// Card Hover Effects (Touch Support)
// ===================================

class CardInteractions {
    constructor() {
        this.cards = document.querySelectorAll('.value-card, .estilo-card, .gallery-item');
        this.init();
    }

    init() {
        this.cards.forEach(card => {
            // Touch events for mobile
            card.addEventListener('touchstart', () => {
                card.classList.add('touch-active');
            }, { passive: true });

            card.addEventListener('touchend', () => {
                setTimeout(() => {
                    card.classList.remove('touch-active');
                }, 300);
            }, { passive: true });

            // Keyboard support
            card.addEventListener('keypress', (e) => {
                if (e.key === 'Enter' || e.key === ' ') {
                    card.click();
                }
            });
        });
    }
}

// ===================================
// Video Gallery Player (TikTok Embeds)
// ===================================

class VideoGallery {
    constructor() {
        this.galleryGrid = document.querySelector('.gallery-grid');
        this.init();
    }

    init() {
        if (!this.galleryGrid) return;

        // Renderizar videos desde EDITABLE_VIDEOS_DATA
        this.renderVideos();

        // Cargar el script de TikTok embed si no está ya cargado
        this.loadTikTokScript();
    }

    renderVideos() {
        // Limpiar el contenedor
        this.galleryGrid.innerHTML = '';

        // Validar que haya videos
        if (!EDITABLE_VIDEOS_DATA || EDITABLE_VIDEOS_DATA.length === 0) {
            console.warn('No hay videos configurados en EDITABLE_VIDEOS_DATA');
            this.galleryGrid.innerHTML = '<p class="gallery-note">No hay videos disponibles en este momento.</p>';
            return;
        }

        // Renderizar cada video desde la estructura de datos
        EDITABLE_VIDEOS_DATA.forEach((videoData, index) => {
            // Validar datos del video
            if (!videoData.url || !videoData.url.includes('tiktok.com')) {
                console.warn(`Video ${index + 1}: URL inválida o no es de TikTok`, videoData);
                return;
            }

            const videoCard = this.createVideoCard(videoData, index);
            this.galleryGrid.appendChild(videoCard);
        });
    }

    createVideoCard(videoData, index) {
        const figure = document.createElement('figure');
        figure.className = 'gallery-item';
        figure.setAttribute('data-video-index', index);

        // Extraer el ID del video de la URL de TikTok
        const videoId = this.extractVideoId(videoData.url);

        // Crear el embed de TikTok usando blockquote
        figure.innerHTML = `
            <blockquote
                class="tiktok-embed"
                cite="${videoData.url}"
                data-video-id="${videoId}"
                style="max-width: 605px; min-width: 325px;">
                <section>
                    <a
                        target="_blank"
                        title="${videoData.title}"
                        href="${videoData.url}">
                        ${videoData.title}
                    </a>
                </section>
            </blockquote>
        `;

        return figure;
    }

    extractVideoId(url) {
        // Extraer el ID del video de la URL de TikTok
        // Formatos soportados:
        // - https://www.tiktok.com/@username/video/1234567890
        // - https://www.tiktok.com/@username/video/1234567890?param=value
        // - https://vm.tiktok.com/SHORTCODE (URLs cortas también funcionan con el embed)

        const match = url.match(/\/video\/(\d+)/);
        if (match && match[1]) {
            return match[1];
        }

        // Si no se encuentra el ID, devolver string vacío
        // El embed de TikTok todavía puede funcionar con la URL completa
        console.warn('No se pudo extraer el ID del video de:', url);
        return '';
    }

    loadTikTokScript() {
        // Verificar si el script ya está cargado
        if (document.querySelector('script[src*="tiktok.com/embed.js"]')) {
            // Si ya está cargado, reinicializar los embeds
            if (window.tiktokEmbed) {
                window.tiktokEmbed.lib.render(document.querySelectorAll('.tiktok-embed'));
            }
            return;
        }

        // Cargar el script de TikTok embed
        const script = document.createElement('script');
        script.src = 'https://www.tiktok.com/embed.js';
        script.async = true;
        document.body.appendChild(script);
    }
}

// ===================================
// Hero Scroll Effect (Parallax + Float)
// ===================================

class HeroScrollEffect {
    constructor() {
        this.heroSection = document.querySelector('.hero-section');
        this.heroBackground = document.querySelector('.hero-background');
        this.heroContent = document.querySelector('.hero-content');
        this.heroTitle = document.querySelector('.hero-title');
        this.letters = document.querySelectorAll('.hero-title .letter');
        this.isDesktop = window.innerWidth >= 768;
        this.ticking = false;

        this.init();
    }

    init() {
        if (!this.heroSection) return;

        // Listen to scroll events (mobile and desktop)
        window.addEventListener('scroll', () => this.onScroll(), { passive: true });

        // Update isDesktop on resize
        window.addEventListener('resize', () => {
            this.isDesktop = window.innerWidth >= 768;
        }, { passive: true });
    }

    onScroll() {
        if (!this.ticking) {
            window.requestAnimationFrame(() => {
                this.updateParallax();
                this.ticking = false;
            });
            this.ticking = true;
        }
    }

    updateParallax() {
        const scrolled = window.pageYOffset;
        const heroHeight = this.heroSection.offsetHeight;

        // Only apply effect while hero is visible
        if (scrolled > heroHeight) return;

        // Calculate scroll progress (0 to 1)
        const scrollProgress = Math.min(scrolled / heroHeight, 1);

        // Background parallax - desktop only (performance)
        if (this.isDesktop && this.heroBackground) {
            const bgMove = scrolled * 0.3;
            this.heroBackground.style.transform = `translateY(${bgMove}px)`;
        }

        // Content fade out - all devices
        if (this.heroContent) {
            const fadeStart = 0.2;
            const fadeProgress = Math.max(0, (scrollProgress - fadeStart) / (1 - fadeStart));
            const opacity = 1 - fadeProgress;
            this.heroContent.style.opacity = opacity;
        }

        // Letter animation - all devices (mobile and desktop)
        if (this.letters.length > 0) {
            this.letters.forEach((letter, index) => {
                // Calculate delay for each letter (stagger effect)
                const delayFactor = index * 0.08; // Delay between letters
                const adjustedProgress = Math.max(0, scrollProgress - delayFactor);

                // Slower float speed (0.8x instead of 1.5x)
                const letterMove = scrolled * 0.8 * adjustedProgress;

                // Fade out with delay
                const letterOpacity = 1 - (adjustedProgress * 1.2);

                letter.style.transform = `translateY(-${letterMove}px)`;
                letter.style.opacity = Math.max(0, letterOpacity);
            });
        }
    }
}

// ===================================
// Performance Monitoring
// ===================================

class PerformanceMonitor {
    constructor() {
        this.init();
    }

    init() {
        // Check Web Vitals when available
        if ('PerformanceObserver' in window) {
            this.observeLCP();
            this.observeFID();
            this.observeCLS();
        }

        // Log page load time
        window.addEventListener('load', () => {
            const loadTime = performance.timing.loadEventEnd - performance.timing.navigationStart;
            console.log(`✨ Epic Motion loaded in ${loadTime}ms`);
        });
    }

    observeLCP() {
        try {
            const observer = new PerformanceObserver((list) => {
                const entries = list.getEntries();
                const lastEntry = entries[entries.length - 1];
                console.log('LCP (Largest Contentful Paint):', lastEntry.renderTime || lastEntry.loadTime);
            });
            observer.observe({ entryTypes: ['largest-contentful-paint'] });
        } catch (e) {
            // LCP not supported
        }
    }

    observeFID() {
        try {
            const observer = new PerformanceObserver((list) => {
                const entries = list.getEntries();
                entries.forEach(entry => {
                    console.log('FID (First Input Delay):', entry.processingStart - entry.startTime);
                });
            });
            observer.observe({ entryTypes: ['first-input'] });
        } catch (e) {
            // FID not supported
        }
    }

    observeCLS() {
        try {
            let clsValue = 0;
            const observer = new PerformanceObserver((list) => {
                for (const entry of list.getEntries()) {
                    if (!entry.hadRecentInput) {
                        clsValue += entry.value;
                        console.log('CLS (Cumulative Layout Shift):', clsValue);
                    }
                }
            });
            observer.observe({ entryTypes: ['layout-shift'] });
        } catch (e) {
            // CLS not supported
        }
    }
}

// ===================================
// WebP Support Detection
// ===================================

class WebPSupport {
    constructor() {
        this.checkSupport();
    }

    async checkSupport() {
        const webpData = 'data:image/webp;base64,UklGRiQAAABXRUJQVlA4IBgAAAAwAQCdASoBAAEAAwA0JaQAA3AA/vuUAAA=';

        try {
            const img = new Image();
            img.src = webpData;
            await img.decode();
            document.documentElement.classList.add('webp-support');
        } catch (e) {
            document.documentElement.classList.add('no-webp-support');
            console.warn('WebP not supported, using fallback images');
        }
    }
}

// ===================================
// DATOS EDITABLES - CLASES DISPONIBLES
// ===================================
// ⚠️ INSTRUCCIONES PARA LA ADMINISTRADORA:
// Edita este objeto para cambiar las clases disponibles
// - disciplina: 'ballet', 'hiphop', 'contemporaneo'
// - dia: Nombre del día (ej: 'LUN', 'MAR', 'MIÉ')
// - fecha: Número del día (ej: 27, 28, 29)
// - hora: Hora de la clase (ej: '10:00 AM', '5:00 PM')
// - lugares: Número de lugares disponibles (ej: 5, 3, 8)

const EDITABLE_CLASES_DATA = {
    ballet: [
        { dia: 'LUN', fecha: 27, hora: '10:00 AM', lugares: 5 },
        { dia: 'MAR', fecha: 28, hora: '3:00 PM', lugares: 3 },
        { dia: 'MIÉ', fecha: 29, hora: '5:00 PM', lugares: 8 },
        { dia: 'JUE', fecha: 30, hora: '10:00 AM', lugares: 4 },
        { dia: 'VIE', fecha: 31, hora: '4:00 PM', lugares: 6 }
    ],
    hiphop: [
        { dia: 'MAR', fecha: 28, hora: '4:00 PM', lugares: 7 },
        { dia: 'MIÉ', fecha: 29, hora: '6:00 PM', lugares: 5 },
        { dia: 'JUE', fecha: 30, hora: '5:00 PM', lugares: 4 },
        { dia: 'VIE', fecha: 31, hora: '7:00 PM', lugares: 6 },
        { dia: 'SÁB', fecha: 1, hora: '11:00 AM', lugares: 8 }
    ],
    contemporaneo: [
        { dia: 'LUN', fecha: 27, hora: '6:00 PM', lugares: 6 },
        { dia: 'MIÉ', fecha: 29, hora: '7:00 PM', lugares: 4 },
        { dia: 'JUE', fecha: 30, hora: '6:30 PM', lugares: 5 },
        { dia: 'VIE', fecha: 31, hora: '6:00 PM', lugares: 7 },
        { dia: 'SÁB', fecha: 1, hora: '10:00 AM', lugares: 5 }
    ]
};

// ===================================
// Editable Videos Data (TikTok URLs)
// ===================================
// INSTRUCCIONES PARA ACTUALIZAR VIDEOS:
// 1. Ve a TikTok: https://www.tiktok.com/@epicmotionds
// 2. Abre el video que quieres mostrar
// 3. Copia la URL completa del navegador
// 4. Pégala aquí reemplazando las URLs de ejemplo
// 5. Puedes agregar o eliminar videos del array
//
// FORMATO: https://www.tiktok.com/@epicmotionds/video/[VIDEO_ID]
// Ejemplo: https://www.tiktok.com/@epicmotionds/video/7234567890123456789

const EDITABLE_VIDEOS_DATA = [
    {
        url: 'https://www.tiktok.com/@epicmotionds/video/7234567890123456789',
        title: 'Presentación de Ballet',
        description: 'Increíble presentación de nuestras alumnas de ballet'
    },
    {
        url: 'https://www.tiktok.com/@epicmotionds/video/7234567890123456790',
        title: 'Presentación de Hip-hop',
        description: 'Energía y talento en nuestra clase de hip-hop'
    },
    {
        url: 'https://www.tiktok.com/@epicmotionds/video/7234567890123456791',
        title: 'Presentación de Contemporáneo',
        description: 'Arte y expresión en danza contemporánea'
    }
];

// ===================================
// Modal de Reserva de Clases
// ===================================

class ReservaModal {
    constructor() {
        this.modal = document.getElementById('reservaModal');
        this.modalContent = this.modal?.querySelector('.modal-content');
        this.modalOverlay = this.modal?.querySelector('.modal-overlay');
        this.closeBtn = this.modal?.querySelector('.modal-close');
        this.tabs = this.modal?.querySelectorAll('.modal-tab');
        this.clasesGrid = document.getElementById('clasesGrid');
        this.triggerButtons = document.querySelectorAll('.btn-primary, .btn');

        this.currentDisciplina = 'ballet';
        this.currentWeekOffset = 0;

        if (this.modal) {
            this.init();
        }
    }

    init() {
        // Abrir modal desde cualquier botón de "AGENDA CLASE" o "CLASE DE PRUEBA"
        this.triggerButtons.forEach(btn => {
            const btnText = btn.textContent.toUpperCase();
            if (btnText.includes('CLASE DE PRUEBA') || btnText.includes('AGENDA CLASE')) {
                btn.addEventListener('click', (e) => {
                    e.preventDefault();
                    this.openModal();
                });
            }
        });

        // Cerrar modal
        this.closeBtn?.addEventListener('click', () => this.closeModal());
        this.modalOverlay?.addEventListener('click', () => this.closeModal());

        // Cerrar con ESC
        document.addEventListener('keydown', (e) => {
            if (e.key === 'Escape' && this.modal.classList.contains('active')) {
                this.closeModal();
            }
        });

        // Cambiar tabs
        this.tabs?.forEach(tab => {
            tab.addEventListener('click', () => {
                const disciplina = tab.dataset.disciplina;
                this.changeDisciplina(disciplina);
            });
        });

        // Navegación de semanas (para futuras expansiones)
        const navArrows = this.modal?.querySelectorAll('.nav-arrow');
        navArrows?.forEach((arrow, index) => {
            arrow.addEventListener('click', () => {
                if (index === 0) {
                    this.previousWeek();
                } else {
                    this.nextWeek();
                }
            });
        });

        // Renderizar clases iniciales
        this.renderClases();
    }

    openModal() {
        this.modal.classList.add('active');
        document.body.style.overflow = 'hidden';
        this.modal.removeAttribute('aria-hidden');

        // Focus trap - delay para evitar warning
        setTimeout(() => {
            this.closeBtn?.focus();
        }, 100);
    }

    closeModal() {
        this.modal.classList.remove('active');
        document.body.style.overflow = '';
        this.modal.setAttribute('aria-hidden', 'true');
    }

    changeDisciplina(disciplina) {
        this.currentDisciplina = disciplina;

        // Update active tab
        this.tabs?.forEach(tab => {
            if (tab.dataset.disciplina === disciplina) {
                tab.classList.add('active');
                tab.setAttribute('aria-selected', 'true');
            } else {
                tab.classList.remove('active');
                tab.setAttribute('aria-selected', 'false');
            }
        });

        // Render new classes
        this.renderClases();
    }

    renderClases() {
        if (!this.clasesGrid) return;

        const clases = EDITABLE_CLASES_DATA[this.currentDisciplina] || [];

        // Clear grid
        this.clasesGrid.innerHTML = '';

        // Generate cards
        clases.forEach(clase => {
            const card = this.createClaseCard(clase);
            this.clasesGrid.appendChild(card);
        });

        // Animation
        const cards = this.clasesGrid.querySelectorAll('.clase-card');
        cards.forEach((card, index) => {
            card.style.opacity = '0';
            card.style.transform = 'translateY(20px)';

            setTimeout(() => {
                card.style.transition = 'all 0.3s ease';
                card.style.opacity = '1';
                card.style.transform = 'translateY(0)';
            }, index * 50);
        });
    }

    createClaseCard(clase) {
        const card = document.createElement('div');
        card.className = 'clase-card';

        card.innerHTML = `
            <div class="clase-card-fecha">${clase.fecha}</div>
            <div class="clase-card-dia">${clase.dia}</div>
            <div class="clase-card-hora">${clase.hora}</div>
            <div class="clase-card-lugares">${clase.lugares} lugar${clase.lugares !== 1 ? 'es' : ''}</div>
        `;

        return card;
    }

    previousWeek() {
        // Placeholder para funcionalidad futura
        console.log('Previous week');
    }

    nextWeek() {
        // Placeholder para funcionalidad futura
        console.log('Next week');
    }
}

// ===================================
// Initialize All Features
// ===================================

class App {
    constructor() {
        this.init();
    }

    init() {
        // Wait for DOM to be ready
        if (document.readyState === 'loading') {
            document.addEventListener('DOMContentLoaded', () => this.initFeatures());
        } else {
            this.initFeatures();
        }
    }

    initFeatures() {
        // Initialize all features
        new ThemeManager();
        new MobileMenu();
        new NavbarScroll();
        new ActiveNav();
        new SmoothScroll();
        new LazyLoader();
        new ScrollAnimations();
        new ThreeCsAnimation();
        new NosotrosAnimation();
        new CardInteractions();
        new VideoGallery();
        new HeroScrollEffect();
        new WebPSupport();
        new ReservaModal();

        // Performance monitoring (only in development)
        if (window.location.hostname === 'localhost' || window.location.hostname === '127.0.0.1') {
            new PerformanceMonitor();
        }

        // Add loaded class to body
        document.body.classList.add('loaded');

        console.log('🎭 Epic Motion Dance Studio - Landing Page Ready');
    }
}

// ===================================
// Start Application
// ===================================

new App();

// ===================================
// Service Worker Registration (PWA Ready)
// ===================================

if ('serviceWorker' in navigator) {
    window.addEventListener('load', () => {
        // Uncomment when service worker is ready
        // navigator.serviceWorker.register('/sw.js')
        //     .then(reg => console.log('✅ Service Worker registered'))
        //     .catch(err => console.log('❌ Service Worker registration failed:', err));
    });
}
