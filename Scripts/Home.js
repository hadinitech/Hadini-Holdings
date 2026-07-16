        // GSAP Animations
        function initAnimations() {
            // Hero section animations
            gsap.to('.hero-subtitle', { opacity: 1, y: 0, duration: 0.8, delay: 0.2 });
            gsap.to('.hero-title', { opacity: 1, y: 0, duration: 0.8, delay: 0.4 });
            gsap.to('.hero-description', { opacity: 1, y: 0, duration: 0.8, delay: 0.6 });
            gsap.to('.hero-cta', { opacity: 1, y: 0, duration: 0.8, delay: 0.8 });
            gsap.to('.hero-cta-secondary', { opacity: 1, y: 0, duration: 0.8, delay: 0.95 });
            gsap.to('.hero-brand-words', { opacity: 1, y: 0, duration: 0.8, delay: 1.05 });
            gsap.to('.hero-trust-item', { opacity: 1, y: 0, duration: 0.8, delay: 1.2 });
            gsap.to('.hero-panel', { opacity: 1, y: 0, duration: 0.9, delay: 0.7 });

            // Services section animations
            gsap.registerPlugin(ScrollTrigger);
            gsap.utils.toArray('.service-card').forEach((card, i) => {
                gsap.to(card, {
                    scrollTrigger: {
                        trigger: card,
                        start: 'top bottom-=100',
                        toggleActions: 'play none none none'
                    },
                    opacity: 1,
                    y: 0,
                    duration: 0.8,
                    delay: i * 0.1
                });
            });

            gsap.utils.toArray('.benefit-card').forEach((card, i) => {
                gsap.fromTo(card,
                    { opacity: 0, y: 30 },
                    {
                        scrollTrigger: {
                            trigger: card,
                            start: 'top bottom-=100',
                            toggleActions: 'play none none none'
                        },
                        opacity: 1,
                        y: 0,
                        duration: 0.7,
                        delay: i * 0.06
                    }
                );
            });

            gsap.utils.toArray('.stat-card').forEach((card, i) => {
                gsap.fromTo(card,
                    { opacity: 0, y: 24 },
                    {
                        scrollTrigger: {
                            trigger: card,
                            start: 'top bottom-=80',
                            toggleActions: 'play none none none'
                        },
                        opacity: 1,
                        y: 0,
                        duration: 0.65,
                        delay: i * 0.08
                    }
                );
            });
        }

        // Section Intro Animation
        gsap.to('.section-intro', {
            scrollTrigger: {
                trigger: '.section-intro',
                start: 'top 80%'
            },
            opacity: 1,
            y: 0,
            duration: 0.45
        });

        // Step Cards Animation
        gsap.utils.toArray('.step-card').forEach((card, index) => {
            gsap.to(card, {
                scrollTrigger: {
                    trigger: card,
                    start: 'top 80%'
                },
                opacity: 1,
                y: 0,
                duration: 0.45,
                delay: index * 0.03
            });
        });

        // FAQ Accordion
const faqItems = document.querySelectorAll('.faq-item');

faqItems.forEach(item => {
    const question = item.querySelector('.faq-question');
    
    question.addEventListener('click', () => {
        const isActive = item.classList.contains('active');
        
        // Close all FAQ items
        faqItems.forEach(faq => {
            faq.classList.remove('active');
        });
        
        // Open clicked item if it wasn't active
        if (!isActive) {
            item.classList.add('active');
        }
    });
});

// FAQ Animation with GSAP
gsap.utils.toArray('.faq-item').forEach((item, index) => {
    gsap.to(item, {
        scrollTrigger: {
            trigger: item,
            start: 'top 85%'
        },
        opacity: 1,
        x: 0,
        duration: 0.6,
        delay: index * 0.1
    });
});

// Initial state for FAQ items
gsap.set('.faq-item', { opacity: 0, x: -30 });


// Demo Section Animation
gsap.to('.demo-text', {
    scrollTrigger: {
        trigger: '.demo-section',
        start: 'top 70%'
    },
    opacity: 1,
    x: 0,
    duration: 0.8
});

gsap.to('.demo-visual', {
    scrollTrigger: {
        trigger: '.demo-section',
        start: 'top 70%'
    },
    opacity: 1,
    x: 0,
    duration: 0.8,
    delay: 0.2
});

// Animate demo metrics
gsap.utils.toArray('.demo-metric').forEach((metric, index) => {
    gsap.to(metric, {
        scrollTrigger: {
            trigger: '.demo-section',
            start: 'top 70%'
        },
        opacity: 1,
        y: 0,
        duration: 0.6,
        delay: 0.4 + (index * 0.1)
    });
});

// Initial state for demo section
gsap.set('.demo-text', { opacity: 0, x: -50 });
gsap.set('.demo-visual', { opacity: 0, x: 50 });
gsap.set('.demo-metric', { opacity: 0, y: 20 });

        // Custom cursor
        function initCursor() {
            const cursor = document.querySelector('.cursor');
            const cursorDot = document.querySelector('.cursor-dot');
            
            document.addEventListener('mousemove', (e) => {
                gsap.to(cursor, { x: e.clientX, y: e.clientY, duration: 0.3 });
                gsap.to(cursorDot, { x: e.clientX, y: e.clientY, duration: 0.1 });
            });
            
            document.addEventListener('mouseenter', () => {
                gsap.to(cursor, { opacity: 1 });
                gsap.to(cursorDot, { opacity: 1 });
            });
            
            document.addEventListener('mouseleave', () => {
                gsap.to(cursor, { opacity: 0 });
                gsap.to(cursorDot, { opacity: 0 });
            });
            
            // Scale cursor on clickable elements
            const clickables = document.querySelectorAll('a, button, input, textarea');
            clickables.forEach(el => {
                el.addEventListener('mouseenter', () => {
                    gsap.to(cursor, { width: 40, height: 40, backgroundColor: 'rgba(100, 255, 218, 0.1)' });
                });
                
                el.addEventListener('mouseleave', () => {
                    gsap.to(cursor, { width: 20, height: 20, backgroundColor: 'transparent' });
                });
            });
        }
        
        // Navbar scroll effect
        function initNavbar() {
            window.addEventListener('scroll', () => {
                const navbar = document.getElementById('navbar');
                if (window.scrollY > 50) {
                    navbar.classList.add('scrolled');
                } else {
                    navbar.classList.remove('scrolled');
                }
            });
        }
        
        // Initialize everything when DOM is loaded
        document.addEventListener('DOMContentLoaded', () => {
            initAnimations();
            initCursor();
            initNavbar();
        });
        document.addEventListener('DOMContentLoaded', function() {
        const mobileMenuToggle = document.querySelector('.mobile-menu-toggle');
        const navContainer = document.querySelector('.nav-container');
        const navLinks = document.querySelectorAll('.nav-links a');

        if (!mobileMenuToggle || !navContainer) {
            return;
        }

        const closeMenu = () => {
            mobileMenuToggle.classList.remove('active');
            mobileMenuToggle.setAttribute('aria-expanded', 'false');
            navContainer.classList.remove('active');
            document.body.classList.remove('menu-open');
        };
        
        mobileMenuToggle.addEventListener('click', function() {
            const isOpen = this.classList.toggle('active');
            this.setAttribute('aria-expanded', String(isOpen));
            navContainer.classList.toggle('active', isOpen);
            document.body.classList.toggle('menu-open', isOpen);
        });
        
        navLinks.forEach(link => {
            link.addEventListener('click', closeMenu);
        });

        window.addEventListener('resize', () => {
            if (window.innerWidth > 768) {
                closeMenu();
            }
        });

        document.addEventListener('keydown', (event) => {
            if (event.key === 'Escape') {
                closeMenu();
            }
        });
    });
