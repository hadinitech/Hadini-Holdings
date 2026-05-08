function initNavbar() {
    const navbar = document.getElementById('navbar');

    window.addEventListener('scroll', () => {
        navbar.classList.toggle('scrolled', window.scrollY > 40);
    });
}

function initMobileMenu() {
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

    mobileMenuToggle.addEventListener('click', () => {
        const isOpen = mobileMenuToggle.classList.toggle('active');
        mobileMenuToggle.setAttribute('aria-expanded', String(isOpen));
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

    document.addEventListener('keydown', event => {
        if (event.key === 'Escape') {
            closeMenu();
        }
    });
}

function initCursor() {
    const cursor = document.querySelector('.cursor');
    const cursorDot = document.querySelector('.cursor-dot');

    if (!cursor || !cursorDot || window.innerWidth <= 768) {
        return;
    }

    document.addEventListener('mousemove', event => {
        gsap.to(cursor, { x: event.clientX, y: event.clientY, opacity: 1, duration: 0.25 });
        gsap.to(cursorDot, { x: event.clientX, y: event.clientY, opacity: 1, duration: 0.08 });
    });

    document.querySelectorAll('a, button').forEach(item => {
        item.addEventListener('mouseenter', () => {
            gsap.to(cursor, { width: 38, height: 38, backgroundColor: 'rgba(100, 255, 218, 0.08)', duration: 0.2 });
        });

        item.addEventListener('mouseleave', () => {
            gsap.to(cursor, { width: 24, height: 24, backgroundColor: 'transparent', duration: 0.2 });
        });
    });
}

function initAnimations() {
    gsap.registerPlugin(ScrollTrigger);

    gsap.from('.pricing-hero-copy > *', {
        opacity: 0,
        y: 24,
        duration: 0.8,
        stagger: 0.12,
        ease: 'power2.out'
    });

    gsap.utils.toArray('.pricing-card, .addon-card, .process-card, .faq-item, .positioning-card, .cta-card').forEach((card, index) => {
        gsap.from(card, {
            scrollTrigger: {
                trigger: card,
                start: 'top 86%'
            },
            opacity: 0,
            y: 28,
            duration: 0.7,
            delay: index * 0.04,
            ease: 'power2.out'
        });
    });
}

document.addEventListener('DOMContentLoaded', () => {
    initNavbar();
    initMobileMenu();
    initCursor();
    initAnimations();
});
