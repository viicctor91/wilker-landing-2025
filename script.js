// Configurações globais
const CONFIG = {
    whatsappNumber: '5573999792250',
    animationDuration: 600,
    scrollOffset: 100,
    debounceDelay: 100
};

// Utilitários
const utils = {
    // Debounce function para otimizar performance
    debounce(func, wait) {
        let timeout;
        return function executedFunction(...args) {
            const later = () => {
                clearTimeout(timeout);
                func(...args);
            };
            clearTimeout(timeout);
            timeout = setTimeout(later, wait);
        };
    },

    // Throttle function para scroll events
    throttle(func, limit) {
        let inThrottle;
        return function() {
            const args = arguments;
            const context = this;
            if (!inThrottle) {
                func.apply(context, args);
                inThrottle = true;
                setTimeout(() => inThrottle = false, limit);
            }
        };
    },

    // Verificar se elemento está visível na viewport
    isElementInViewport(el, offset = 0) {
        const rect = el.getBoundingClientRect();
        return (
            rect.top >= -offset &&
            rect.left >= 0 &&
            rect.bottom <= (window.innerHeight || document.documentElement.clientHeight) + offset &&
            rect.right <= (window.innerWidth || document.documentElement.clientWidth)
        );
    },

    // Smooth scroll para âncoras
    smoothScrollTo(target, duration = 800) {
        const targetElement = document.querySelector(target);
        if (!targetElement) return;

        const targetPosition = targetElement.getBoundingClientRect().top + window.pageYOffset - 80;
        const startPosition = window.pageYOffset;
        const distance = targetPosition - startPosition;
        let startTime = null;

        function animation(currentTime) {
            if (startTime === null) startTime = currentTime;
            const timeElapsed = currentTime - startTime;
            const run = ease(timeElapsed, startPosition, distance, duration);
            window.scrollTo(0, run);
            if (timeElapsed < duration) requestAnimationFrame(animation);
        }

        function ease(t, b, c, d) {
            t /= d / 2;
            if (t < 1) return c / 2 * t * t + b;
            t--;
            return -c / 2 * (t * (t - 2) - 1) + b;
        }

        requestAnimationFrame(animation);
    },

    // Gerar mensagem WhatsApp
    generateWhatsAppMessage(context = 'geral') {
        const messages = {
            hero: 'Olá! Vi a landing page do sistema de gestão de iPhones e gostaria de saber mais detalhes sobre como contratar.',
            pricing: 'Olá! Tenho interesse no sistema de gestão de iPhones. Gostaria de conhecer melhor os planos e formas de pagamento.',
            demo: 'Olá! Fiquei interessado nas funcionalidades do sistema. Gostaria de ver uma demonstração completa.',
            final: 'Olá! Quero contratar o sistema de gestão de iPhones. Quando podemos conversar sobre os detalhes?',
            geral: 'Olá! Vi o sistema de gestão de iPhones e gostaria de mais informações.'
        };
        return messages[context] || messages.geral;
    }
};

// Gerenciador de Navegação
class NavigationManager {
    constructor() {
        this.navbar = document.querySelector('.navbar');
        this.mobileToggle = document.querySelector('.mobile-menu-toggle');
        this.navLinks = document.querySelectorAll('.nav-link');
        this.lastScrollY = window.scrollY;
        
        this.init();
    }

    init() {
        this.setupScrollEffect();
        this.setupMobileMenu();
        this.setupSmoothScroll();
        this.setupActiveLink();
    }

    setupScrollEffect() {
        const handleScroll = utils.throttle(() => {
            const currentScrollY = window.scrollY;
            
            // Navbar background opacity
            if (currentScrollY > 50) {
                this.navbar.style.background = 'rgba(10, 10, 10, 0.98)';
                this.navbar.style.backdropFilter = 'blur(20px)';
            } else {
                this.navbar.style.background = 'rgba(10, 10, 10, 0.95)';
                this.navbar.style.backdropFilter = 'blur(20px)';
            }

            // Hide/show navbar on scroll
            if (currentScrollY > this.lastScrollY && currentScrollY > 100) {
                this.navbar.style.transform = 'translateY(-100%)';
            } else {
                this.navbar.style.transform = 'translateY(0)';
            }
            
            this.lastScrollY = currentScrollY;
        }, 10);

        window.addEventListener('scroll', handleScroll);
    }

    setupMobileMenu() {
        if (!this.mobileToggle) return;
        
        const mobileMenu = document.querySelector('.mobile-menu');
        if (!mobileMenu) return;
        
        this.mobileToggle.addEventListener('click', () => {
            this.mobileToggle.classList.toggle('active');
            mobileMenu.classList.toggle('active');
            document.body.classList.toggle('menu-open');
        });
        
        // Fechar menu ao clicar nos links
        const mobileLinks = mobileMenu.querySelectorAll('.nav-link, .btn-whatsapp');
        mobileLinks.forEach(link => {
            link.addEventListener('click', () => {
                this.mobileToggle.classList.remove('active');
                mobileMenu.classList.remove('active');
                document.body.classList.remove('menu-open');
            });
        });
        
        // Fechar menu ao clicar fora
        document.addEventListener('click', (e) => {
            if (!this.mobileToggle.contains(e.target) && !mobileMenu.contains(e.target)) {
                this.mobileToggle.classList.remove('active');
                mobileMenu.classList.remove('active');
                document.body.classList.remove('menu-open');
            }
        });
        
        // Fechar menu ao redimensionar para desktop
        window.addEventListener('resize', () => {
            if (window.innerWidth > 768) {
                this.mobileToggle.classList.remove('active');
                mobileMenu.classList.remove('active');
                document.body.classList.remove('menu-open');
            }
        });
    }

    setupSmoothScroll() {
        this.navLinks.forEach(link => {
            link.addEventListener('click', (e) => {
                const href = link.getAttribute('href');
                if (href && href.startsWith('#')) {
                    e.preventDefault();
                    utils.smoothScrollTo(href);
                }
            });
        });
    }

    setupActiveLink() {
        const sections = document.querySelectorAll('section[id]');
        
        const handleScroll = utils.throttle(() => {
            let current = '';
            
            sections.forEach(section => {
                const sectionTop = section.getBoundingClientRect().top;
                if (sectionTop <= 100) {
                    current = section.getAttribute('id');
                }
            });

            this.navLinks.forEach(link => {
                link.classList.remove('active');
                if (link.getAttribute('href') === `#${current}`) {
                    link.classList.add('active');
                }
            });
        }, 100);

        window.addEventListener('scroll', handleScroll);
    }
}

// Gerenciador de Animações
class AnimationManager {
    constructor() {
        this.animatedElements = document.querySelectorAll('.scroll-animate');
        this.init();
    }

    init() {
        this.setupScrollAnimations();
        this.setupHoverAnimations();
        this.setupCounterAnimations();
    }

    setupScrollAnimations() {
        const observerOptions = {
            threshold: 0.1,
            rootMargin: '0px 0px -50px 0px'
        };

        const observer = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    entry.target.classList.add('animate');
                    
                    // Elementos já visíveis por padrão
                    const children = entry.target.querySelectorAll('.benefit-card, .demo-card, .pricing-card');
                    children.forEach((child) => {
                        child.style.opacity = '1';
                        child.style.transform = 'translateY(0)';
                    });
                }
            });
        }, observerOptions);

        this.animatedElements.forEach(el => {
            observer.observe(el);
        });
    }

    setupHoverAnimations() {
        // Cards hover effects
        const cards = document.querySelectorAll('.benefit-card, .demo-card, .pricing-card');
        
        cards.forEach(card => {
            card.addEventListener('mouseenter', () => {
                card.style.transform = 'translateY(-10px) scale(1.02)';
            });
            
            card.addEventListener('mouseleave', () => {
                card.style.transform = 'translateY(0) scale(1)';
            });
        });

        // Button hover effects
        const buttons = document.querySelectorAll('.btn-primary, .btn-secondary, .btn-whatsapp, .btn-pricing, .btn-cta-final');
        
        buttons.forEach(button => {
            button.addEventListener('mouseenter', () => {
                button.style.transform = 'translateY(-3px)';
            });
            
            button.addEventListener('mouseleave', () => {
                button.style.transform = 'translateY(0)';
            });
        });
    }

    setupCounterAnimations() {
        const counters = document.querySelectorAll('.stat-number');
        
        const animateCounter = (counter) => {
            const target = parseInt(counter.textContent.replace(/[^0-9]/g, ''));
            const duration = 2000;
            const step = target / (duration / 16);
            let current = 0;
            
            const timer = setInterval(() => {
                current += step;
                if (current >= target) {
                    counter.textContent = target.toLocaleString('pt-BR');
                    clearInterval(timer);
                } else {
                    counter.textContent = Math.floor(current).toLocaleString('pt-BR');
                }
            }, 16);
        };

        const observer = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    animateCounter(entry.target);
                    observer.unobserve(entry.target);
                }
            });
        });

        counters.forEach(counter => {
            observer.observe(counter);
        });
    }
}

// Gerenciador de WhatsApp
class WhatsAppManager {
    constructor() {
        this.whatsappButtons = document.querySelectorAll('[href*="whatsapp"], .btn-whatsapp, .btn-primary, .btn-cta-final');
        this.init();
    }

    init() {
        this.setupWhatsAppLinks();
        this.setupClickTracking();
    }

    setupWhatsAppLinks() {
        this.whatsappButtons.forEach(button => {
            button.addEventListener('click', (e) => {
                e.preventDefault();
                
                // Determinar contexto baseado na seção
                const section = button.closest('section');
                let context = 'geral';
                
                if (section) {
                    if (section.classList.contains('hero')) context = 'hero';
                    else if (section.classList.contains('pricing')) context = 'pricing';
                    else if (section.classList.contains('demo')) context = 'demo';
                    else if (section.classList.contains('final-cta')) context = 'final';
                }
                
                this.openWhatsApp(context);
            });
        });
    }

    openWhatsApp(context = 'geral') {
        const message = utils.generateWhatsAppMessage(context);
        const encodedMessage = encodeURIComponent(message);
        const whatsappUrl = `https://wa.me/${CONFIG.whatsappNumber}?text=${encodedMessage}`;
        
        // Adicionar efeito visual no botão
        const button = event.target.closest('button, a');
        if (button) {
            button.style.transform = 'scale(0.95)';
            setTimeout(() => {
                button.style.transform = '';
            }, 150);
        }
        
        // Abrir WhatsApp
        window.open(whatsappUrl, '_blank');
        
        // Analytics (se implementado)
        this.trackWhatsAppClick(context);
    }

    setupClickTracking() {
        // Implementar tracking de cliques se necessário
    }

    trackWhatsAppClick(context) {
        // Implementar analytics se necessário
        console.log(`WhatsApp clicked - Context: ${context}`);
    }
}

// Gerenciador de Performance
class PerformanceManager {
    constructor() {
        this.init();
    }

    init() {
        this.setupLazyLoading();
        this.setupImageOptimization();
        this.preloadCriticalResources();
    }

    setupLazyLoading() {
        const images = document.querySelectorAll('img[data-src]');
        
        const imageObserver = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    const img = entry.target;
                    img.src = img.dataset.src;
                    img.classList.remove('lazy');
                    imageObserver.unobserve(img);
                }
            });
        });

        images.forEach(img => imageObserver.observe(img));
    }

    setupImageOptimization() {
        // Implementar otimização de imagens se necessário
    }

    preloadCriticalResources() {
        // Preload de recursos críticos
        const criticalResources = [
            // Adicionar URLs de recursos críticos se necessário
        ];

        criticalResources.forEach(resource => {
            const link = document.createElement('link');
            link.rel = 'preload';
            link.href = resource;
            link.as = 'image';
            document.head.appendChild(link);
        });
    }
}

// Gerenciador de Formulários (se necessário)
class FormManager {
    constructor() {
        this.forms = document.querySelectorAll('form');
        this.init();
    }

    init() {
        this.setupFormValidation();
        this.setupFormSubmission();
    }

    setupFormValidation() {
        // Implementar validação de formulários se necessário
    }

    setupFormSubmission() {
        // Implementar submissão de formulários se necessário
    }
}

// Gerenciador de Acessibilidade
class AccessibilityManager {
    constructor() {
        this.init();
    }

    init() {
        this.setupKeyboardNavigation();
        this.setupFocusManagement();
        this.setupARIALabels();
    }

    setupKeyboardNavigation() {
        document.addEventListener('keydown', (e) => {
            if (e.key === 'Tab') {
                document.body.classList.add('keyboard-navigation');
            }
        });

        document.addEventListener('mousedown', () => {
            document.body.classList.remove('keyboard-navigation');
        });
    }

    setupFocusManagement() {
        const focusableElements = document.querySelectorAll(
            'a[href], button, textarea, input[type="text"], input[type="radio"], input[type="checkbox"], select'
        );

        focusableElements.forEach(element => {
            element.addEventListener('focus', () => {
                element.style.outline = '2px solid var(--primary-color)';
                element.style.outlineOffset = '2px';
            });

            element.addEventListener('blur', () => {
                element.style.outline = '';
                element.style.outlineOffset = '';
            });
        });
    }

    setupARIALabels() {
        // Adicionar labels ARIA se necessário
        const buttons = document.querySelectorAll('button:not([aria-label])');
        buttons.forEach(button => {
            if (button.textContent.trim()) {
                button.setAttribute('aria-label', button.textContent.trim());
            }
        });
    }
}

// Inicialização da aplicação
class App {
    constructor() {
        this.managers = {};
        this.init();
    }

    init() {
        // Aguardar DOM estar pronto
        if (document.readyState === 'loading') {
            document.addEventListener('DOMContentLoaded', () => this.initializeManagers());
        } else {
            this.initializeManagers();
        }
    }

    initializeManagers() {
        try {
            // Inicializar gerenciadores
            this.managers.navigation = new NavigationManager();
            this.managers.animation = new AnimationManager();
            this.managers.whatsapp = new WhatsAppManager();
            this.managers.performance = new PerformanceManager();
            this.managers.form = new FormManager();
            this.managers.accessibility = new AccessibilityManager();

            // Configurar elementos iniciais
            this.setupInitialAnimations();
            this.setupErrorHandling();
            
            console.log('🚀 Landing page initialized successfully!');
        } catch (error) {
            console.error('❌ Error initializing app:', error);
        }
    }

    setupInitialAnimations() {
        // Adicionar classes de animação inicial
        const heroContent = document.querySelector('.hero-content');
        const heroVisual = document.querySelector('.hero-visual');
        
        if (heroContent) {
            heroContent.classList.add('animate-fade-left');
        }
        
        if (heroVisual) {
            heroVisual.classList.add('animate-fade-right');
        }

        // Adicionar classes scroll-animate para seções
        const sections = document.querySelectorAll('.about, .demo, .pricing, .final-cta');
        sections.forEach(section => {
            section.classList.add('scroll-animate');
        });
    }

    setupErrorHandling() {
        window.addEventListener('error', (e) => {
            console.error('JavaScript Error:', e.error);
        });

        window.addEventListener('unhandledrejection', (e) => {
            console.error('Unhandled Promise Rejection:', e.reason);
        });
    }
}

// Inicializar aplicação
const app = new App();

// Exportar para uso global se necessário
window.LandingPageApp = {
    app,
    utils,
    CONFIG
};

// Service Worker registration (opcional)
if ('serviceWorker' in navigator) {
    window.addEventListener('load', () => {
        // Implementar service worker se necessário
    });
}

// Adicionar estilos CSS dinâmicos para animações
const dynamicStyles = `
    .keyboard-navigation *:focus {
        outline: 2px solid var(--primary-color) !important;
        outline-offset: 2px !important;
    }
    
    .benefit-card, .demo-card, .pricing-card {
        opacity: 1;
        transform: translateY(0);
        transition: all 0.3s ease-out;
    }
    
    .scroll-animate.animate .benefit-card,
    .scroll-animate.animate .demo-card,
    .scroll-animate.animate .pricing-card {
        opacity: 1;
        transform: translateY(0);
    }
    
    .lazy {
        opacity: 0;
        transition: opacity 0.3s;
    }
    
    .lazy.loaded {
        opacity: 1;
    }
    
    @media (prefers-reduced-motion: reduce) {
        .animate-fade-up,
        .animate-fade-left,
        .animate-fade-right,
        .animate-pulse {
            animation: none !important;
        }
        
        .scroll-animate {
            opacity: 1 !important;
            transform: none !important;
        }
    }
`;

// Adicionar estilos ao documento
const styleSheet = document.createElement('style');
styleSheet.textContent = dynamicStyles;
document.head.appendChild(styleSheet);