// Initialize variables
let themeToggle, mobileMenuToggle, nav, contactForm, formStatus;
let filterBtns, portfolioItems, navLinks;

// Wait for DOM to be fully loaded
document.addEventListener('DOMContentLoaded', function() {
    // Initialize DOM elements
    initializeDOMElements();
    
    // Initialize all components
    const themeManager = new ThemeManager();
    const navigation = new Navigation();
    const portfolioFilter = new PortfolioFilter();
    const contactFormManager = new ContactFormManager();
    const scrollAnimations = new ScrollAnimations();
    const counterAnimation = new CounterAnimation();
    const loadingManager = new LoadingManager();
    const enhancedInteractions = new EnhancedInteractions();
    
    console.log('Toward.Digital app initialized successfully');
});

function initializeDOMElements() {
    themeToggle = document.getElementById('themeToggle');
    mobileMenuToggle = document.getElementById('mobileMenuToggle');
    nav = document.querySelector('.nav');
    contactForm = document.getElementById('contactForm');
    formStatus = document.getElementById('formStatus');
    filterBtns = document.querySelectorAll('.filter-btn');
    portfolioItems = document.querySelectorAll('.portfolio-item');
    navLinks = document.querySelectorAll('.nav__link');
    
    console.log('DOM elements initialized:', {
        themeToggle: !!themeToggle,
        mobileMenuToggle: !!mobileMenuToggle,
        nav: !!nav,
        navLinks: navLinks.length,
        filterBtns: filterBtns.length,
        portfolioItems: portfolioItems.length
    });
}

// Theme Management
class ThemeManager {
    constructor() {
        this.currentTheme = this.getStoredTheme() || 'light';
        this.init();
    }

    getStoredTheme() {
        try {
            return localStorage.getItem('theme');
        } catch (e) {
            console.warn('localStorage not available, using default theme');
            return 'light';
        }
    }

    setStoredTheme(theme) {
        try {
            localStorage.setItem('theme', theme);
        } catch (e) {
            console.warn('localStorage not available, theme will not persist');
        }
    }

    init() {
        console.log('Initializing theme manager with theme:', this.currentTheme);
        this.setTheme(this.currentTheme);
        
        if (themeToggle) {
            themeToggle.addEventListener('click', (e) => {
                e.preventDefault();
                console.log('Theme toggle clicked');
                this.toggleTheme();
            });
            console.log('Theme toggle event listener added');
        } else {
            console.warn('Theme toggle button not found');
        }
    }

    setTheme(theme) {
        console.log('Setting theme to:', theme);
        document.documentElement.setAttribute('data-color-scheme', theme);
        document.body.setAttribute('data-color-scheme', theme);
        this.currentTheme = theme;
        this.setStoredTheme(theme);
        
        // Update theme toggle icon
        this.updateThemeToggleIcon(theme);
    }

    updateThemeToggleIcon(theme) {
        if (themeToggle) {
            const sunIcon = themeToggle.querySelector('.fa-sun');
            const moonIcon = themeToggle.querySelector('.fa-moon');
            
            if (sunIcon && moonIcon) {
                if (theme === 'dark') {
                    sunIcon.style.opacity = '0';
                    moonIcon.style.opacity = '1';
                    themeToggle.style.background = 'var(--color-secondary)';
                } else {
                    sunIcon.style.opacity = '1';
                    moonIcon.style.opacity = '0';
                    themeToggle.style.background = 'var(--color-secondary)';
                }
                console.log('Theme toggle icon updated for theme:', theme);
            }
        }
    }

    toggleTheme() {
        const newTheme = this.currentTheme === 'light' ? 'dark' : 'light';
        console.log('Toggling theme from', this.currentTheme, 'to', newTheme);
        this.setTheme(newTheme);
    }
}

// Navigation Management
class Navigation {
    constructor() {
        this.isMenuOpen = false;
        this.init();
    }

    init() {
        console.log('Initializing navigation');
        
        // Mobile menu toggle
        if (mobileMenuToggle) {
            mobileMenuToggle.addEventListener('click', () => this.toggleMobileMenu());
        }
        
        // Smooth scrolling for navigation links
        if (navLinks.length > 0) {
            navLinks.forEach((link, index) => {
                link.addEventListener('click', (e) => {
                    console.log('Navigation link clicked:', link.getAttribute('href'));
                    this.handleNavClick(e);
                });
            });
            console.log('Navigation click handlers added to', navLinks.length, 'links');
        }

        // Active link highlighting on scroll
        window.addEventListener('scroll', () => this.updateActiveLink());
        
        // Header background on scroll
        window.addEventListener('scroll', () => this.updateHeaderBackground());
        
        console.log('Navigation initialized successfully');
    }

    toggleMobileMenu() {
        this.isMenuOpen = !this.isMenuOpen;
        if (nav) {
            nav.style.display = this.isMenuOpen ? 'block' : 'none';
        }
        
        // Animate hamburger menu
        if (mobileMenuToggle) {
            const spans = mobileMenuToggle.querySelectorAll('span');
            spans.forEach((span, index) => {
                if (this.isMenuOpen) {
                    if (index === 0) span.style.transform = 'rotate(45deg) translate(5px, 5px)';
                    if (index === 1) span.style.opacity = '0';
                    if (index === 2) span.style.transform = 'rotate(-45deg) translate(7px, -6px)';
                } else {
                    span.style.transform = 'none';
                    span.style.opacity = '1';
                }
            });
        }
    }

    handleNavClick(e) {
        e.preventDefault();
        const href = e.target.getAttribute('href');
        console.log('Handling navigation click for:', href);
        
        if (href && href.startsWith('#')) {
            const targetId = href.substring(1);
            console.log('Looking for target element with ID:', targetId);
            
            let target = document.getElementById(targetId);
            
            // Handle special case for "home" link pointing to hero section
            if (!target && targetId === 'home') {
                target = document.querySelector('.hero') || document.querySelector('section');
            }
            
            if (target) {
                console.log('Target element found, scrolling to:', target);
                const header = document.querySelector('.header');
                const headerHeight = header ? header.offsetHeight : 80;
                const targetPosition = target.offsetTop - headerHeight - 20;
                
                console.log('Scrolling to position:', targetPosition);
                
                window.scrollTo({
                    top: Math.max(0, targetPosition),
                    behavior: 'smooth'
                });
            } else {
                console.warn('Target element not found for ID:', targetId);
                // Fallback: try to find any section that matches
                const allSections = document.querySelectorAll('section');
                console.log('Available sections:', Array.from(allSections).map(s => s.id || s.className));
            }
        }
        
        // Close mobile menu if open
        if (this.isMenuOpen) {
            this.toggleMobileMenu();
        }
    }

    updateActiveLink() {
        const sections = document.querySelectorAll('section[id]');
        const header = document.querySelector('.header');
        const headerHeight = header ? header.offsetHeight : 80;
        
        let currentSection = '';
        sections.forEach(section => {
            const sectionTop = section.offsetTop - headerHeight - 100;
            if (window.scrollY >= sectionTop) {
                currentSection = section.getAttribute('id');
            }
        });
        
        // Default to home if at top
        if (window.scrollY < 200) {
            currentSection = 'home';
        }
        
        navLinks.forEach(link => {
            link.classList.remove('active');
            const href = link.getAttribute('href');
            if (href === `#${currentSection}`) {
                link.classList.add('active');
            }
        });
    }

    updateHeaderBackground() {
        const header = document.querySelector('.header');
        if (header) {
            if (window.scrollY > 100) {
                header.style.background = 'rgba(var(--color-surface-rgb, 255, 255, 253), 0.98)';
                header.style.boxShadow = 'var(--shadow-md)';
            } else {
                header.style.background = 'rgba(var(--color-surface-rgb, 255, 255, 253), 0.95)';
                header.style.boxShadow = 'none';
            }
        }
    }
}

// Portfolio Filter Management
class PortfolioFilter {
    constructor() {
        this.init();
    }

    init() {
        console.log('Initializing portfolio filter with', filterBtns.length, 'buttons');
        filterBtns.forEach(btn => {
            btn.addEventListener('click', (e) => {
                console.log('Portfolio filter clicked:', e.target.getAttribute('data-filter'));
                this.handleFilterClick(e);
            });
        });
    }

    handleFilterClick(e) {
        const filter = e.target.getAttribute('data-filter');
        console.log('Filtering portfolio by:', filter);
        
        // Update active button
        filterBtns.forEach(btn => btn.classList.remove('active'));
        e.target.classList.add('active');
        
        // Filter portfolio items
        this.filterItems(filter);
    }

    filterItems(filter) {
        console.log('Applying filter to', portfolioItems.length, 'portfolio items');
        portfolioItems.forEach((item, index) => {
            const category = item.getAttribute('data-category');
            const shouldShow = filter === 'all' || category === filter;
            
            console.log(`Item ${index}: category=${category}, shouldShow=${shouldShow}`);
            
            // Add staggered animation delay
            setTimeout(() => {
                if (shouldShow) {
                    item.style.display = 'block';
                    item.style.opacity = '0';
                    item.style.transform = 'translateY(30px)';
                    
                    // Animate in
                    setTimeout(() => {
                        item.style.opacity = '1';
                        item.style.transform = 'translateY(0)';
                    }, 50);
                } else {
                    item.style.opacity = '0';
                    item.style.transform = 'translateY(-30px)';
                    
                    setTimeout(() => {
                        item.style.display = 'none';
                    }, 300);
                }
            }, index * 100);
        });
    }
}

// Contact Form Management
class ContactFormManager {
    constructor() {
        this.init();
    }

    init() {
        if (contactForm) {
            contactForm.addEventListener('submit', (e) => this.handleSubmit(e));
            console.log('Contact form initialized');
        }
    }

    async handleSubmit(e) {
        e.preventDefault();
        console.log('Contact form submitted');
        
        const submitBtn = contactForm.querySelector('button[type="submit"]');
        const originalText = submitBtn ? submitBtn.textContent : 'Send Message';
        
        // Show loading state
        if (submitBtn) {
            submitBtn.textContent = 'Sending...';
            submitBtn.disabled = true;
        }
        this.hideStatus();
        
        try {
            const formData = new FormData(contactForm);
            console.log('Sending form data to:', contactForm.action);
            
            const response = await fetch(contactForm.action, {
                method: 'POST',
                body: formData,
                headers: {
                    'Accept': 'application/json'
                }
            });
            
            if (response.ok) {
                this.showStatus('Thank you! Your message has been sent successfully. We\'ll get back to you within 24 hours.', 'success');
                contactForm.reset();
                console.log('Form submitted successfully');
            } else {
                throw new Error('Failed to send message');
            }
        } catch (error) {
            console.error('Form submission error:', error);
            this.showStatus('Sorry, there was an error sending your message. Please try again or call us directly.', 'error');
        } finally {
            if (submitBtn) {
                submitBtn.textContent = originalText;
                submitBtn.disabled = false;
            }
        }
    }

    showStatus(message, type) {
        if (formStatus) {
            formStatus.textContent = message;
            formStatus.className = `form-status ${type}`;
            
            // Auto hide after 5 seconds
            setTimeout(() => {
                this.hideStatus();
            }, 5000);
        }
    }

    hideStatus() {
        if (formStatus) {
            formStatus.className = 'form-status';
        }
    }
}

// Scroll Animations
class ScrollAnimations {
    constructor() {
        this.observer = null;
        this.init();
    }

    init() {
        // Create intersection observer for scroll animations
        this.observer = new IntersectionObserver(
            (entries) => this.handleIntersection(entries),
            {
                threshold: 0.1,
                rootMargin: '0px 0px -50px 0px'
            }
        );

        // Observe elements for animation
        this.observeElements();
        
        // Parallax effects
        window.addEventListener('scroll', () => this.handleParallax());
    }

    observeElements() {
        const animatedElements = document.querySelectorAll(`
            .service-card,
            .use-case,
            .portfolio-item,
            .team-member,
            .testimonial,
            .contact-item,
            .stat-card
        `);

        console.log('Setting up scroll animations for', animatedElements.length, 'elements');

        animatedElements.forEach(element => {
            element.style.opacity = '0';
            element.style.transform = 'translateY(30px)';
            element.style.transition = 'opacity 0.6s ease, transform 0.6s ease';
            this.observer.observe(element);
        });
    }

    handleIntersection(entries) {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                const element = entry.target;
                
                // Add staggered delay for grid items
                const siblings = Array.from(element.parentElement.children);
                const index = siblings.indexOf(element);
                const delay = index * 100;
                
                setTimeout(() => {
                    element.style.opacity = '1';
                    element.style.transform = 'translateY(0)';
                }, delay);
                
                this.observer.unobserve(element);
            }
        });
    }

    handleParallax() {
        const scrolled = window.pageYOffset;
        const particles = document.querySelectorAll('.hero__particle');
        
        particles.forEach((particle, index) => {
            const speed = 0.2 + (index * 0.1);
            const yPos = -(scrolled * speed);
            particle.style.transform = `translateY(${yPos}px)`;
        });
    }
}

// Counter Animation
class CounterAnimation {
    constructor() {
        this.counters = document.querySelectorAll('.dashboard-stat__value, .stat-card__number');
        this.animatedCounters = new Set();
        this.init();
    }

    init() {
        if (this.counters.length > 0) {
            const observer = new IntersectionObserver(
                (entries) => this.handleCounterIntersection(entries),
                { threshold: 0.5 }
            );

            this.counters.forEach(counter => {
                observer.observe(counter);
            });
            
            console.log('Counter animation initialized for', this.counters.length, 'counters');
        }
    }

    handleCounterIntersection(entries) {
        entries.forEach(entry => {
            if (entry.isIntersecting && !this.animatedCounters.has(entry.target)) {
                this.animatedCounters.add(entry.target);
                this.animateCounter(entry.target);
            }
        });
    }

    animateCounter(element) {
        const text = element.textContent;
        const hasPercent = text.includes('%');
        const hasPlus = text.includes('+');
        const numMatch = text.match(/[\d.]+/);
        
        if (!numMatch) return;
        
        const finalNum = parseFloat(numMatch[0]);
        const duration = 2000;
        const steps = 60;
        const stepValue = finalNum / steps;
        const stepDuration = duration / steps;
        
        let currentNum = 0;
        
        const timer = setInterval(() => {
            currentNum += stepValue;
            
            if (currentNum >= finalNum) {
                currentNum = finalNum;
                clearInterval(timer);
            }
            
            let displayValue;
            if (text === '24/7') {
                element.textContent = '24/7';
                clearInterval(timer);
                return;
            } else if (text === '1 Day') {
                element.textContent = '1 Day';
                clearInterval(timer);
                return;
            } else if (hasPercent) {
                displayValue = currentNum.toFixed(1) + '%';
            } else if (hasPlus) {
                displayValue = Math.floor(currentNum) + '+';
            } else {
                displayValue = currentNum.toFixed(1);
            }
            
            element.textContent = displayValue;
        }, stepDuration);
    }
}

// Loading Manager
class LoadingManager {
    constructor() {
        this.init();
    }

    init() {
        // Add loading class to body
        document.body.classList.add('loading');
        
        window.addEventListener('load', () => {
            setTimeout(() => {
                document.body.classList.remove('loading');
                this.animateHeroContent();
            }, 100);
        });
    }

    animateHeroContent() {
        const heroElements = document.querySelectorAll(`
            .hero__badge,
            .hero__title-line,
            .hero__subtitle,
            .hero__actions,
            .hero__visual
        `);

        heroElements.forEach((element, index) => {
            if (element) {
                setTimeout(() => {
                    element.style.opacity = '1';
                    element.style.transform = 'translateY(0)';
                }, index * 200);
            }
        });
    }
}

// Enhanced Interactions
class EnhancedInteractions {
    constructor() {
        this.init();
    }

    init() {
        this.addCardHoverEffects();
        this.addButtonRippleEffect();
        this.addSmoothTransitions();
    }

    addCardHoverEffects() {
        const cards = document.querySelectorAll('.service-card, .portfolio-item, .team-member');
        
        cards.forEach(card => {
            card.addEventListener('mouseenter', (e) => {
                const rect = card.getBoundingClientRect();
                const centerX = rect.left + rect.width / 2;
                const centerY = rect.top + rect.height / 2;
                
                card.style.transformOrigin = `${centerX - rect.left}px ${centerY - rect.top}px`;
            });
        });
    }

    addButtonRippleEffect() {
        const buttons = document.querySelectorAll('.btn, .filter-btn');
        
        buttons.forEach(button => {
            button.addEventListener('click', (e) => {
                const existingRipple = button.querySelector('.ripple');
                if (existingRipple) {
                    existingRipple.remove();
                }
                
                const rect = button.getBoundingClientRect();
                const ripple = document.createElement('span');
                const size = Math.max(rect.width, rect.height);
                const x = e.clientX - rect.left - size / 2;
                const y = e.clientY - rect.top - size / 2;
                
                ripple.style.width = ripple.style.height = size + 'px';
                ripple.style.left = x + 'px';
                ripple.style.top = y + 'px';
                ripple.classList.add('ripple');
                
                button.appendChild(ripple);
                
                setTimeout(() => {
                    if (ripple.parentNode) {
                        ripple.remove();
                    }
                }, 600);
            });
        });
    }

    addSmoothTransitions() {
        // Add CSS for ripple effect and loading states
        if (!document.getElementById('enhanced-styles')) {
            const style = document.createElement('style');
            style.id = 'enhanced-styles';
            style.textContent = `
                .btn, .filter-btn {
                    position: relative;
                    overflow: hidden;
                }
                
                .ripple {
                    position: absolute;
                    border-radius: 50%;
                    background: rgba(255, 255, 255, 0.3);
                    pointer-events: none;
                    transform: scale(0);
                    animation: ripple-animation 0.6s ease-out;
                }
                
                @keyframes ripple-animation {
                    to {
                        transform: scale(4);
                        opacity: 0;
                    }
                }
                
                .loading * {
                    transition: none !important;
                    animation: none !important;
                }
                
                /* Theme toggle improvements */
                .theme-toggle {
                    display: flex !important;
                    align-items: center;
                    justify-content: space-between;
                    padding: 4px;
                    background: var(--color-secondary);
                    position: relative;
                }
                
                .theme-toggle i {
                    transition: opacity 0.3s ease;
                    z-index: 2;
                }
                
                /* Smooth scrolling improvements */
                html {
                    scroll-behavior: smooth;
                }
                
                @media (prefers-reduced-motion: reduce) {
                    html {
                        scroll-behavior: auto;
                    }
                    * {
                        animation-duration: 0.01ms !important;
                        animation-iteration-count: 1 !important;
                        transition-duration: 0.01ms !important;
                    }
                }
            `;
            document.head.appendChild(style);
        }
    }
}

// Add manual scroll to functionality for testing
window.scrollToSection = function(sectionId) {
    console.log('Manual scroll to section:', sectionId);
    const target = document.getElementById(sectionId);
    if (target) {
        const header = document.querySelector('.header');
        const headerHeight = header ? header.offsetHeight : 80;
        const targetPosition = target.offsetTop - headerHeight - 20;
        
        window.scrollTo({
            top: Math.max(0, targetPosition),
            behavior: 'smooth'
        });
    } else {
        console.error('Section not found:', sectionId);
    }
};

// Export for debugging
window.TowardDigital = {
    ThemeManager,
    Navigation,
    PortfolioFilter,
    ContactFormManager,
    ScrollAnimations,
    CounterAnimation,
    scrollToSection: window.scrollToSection,
    elements: {
        themeToggle,
        navLinks,
        filterBtns
    }
};