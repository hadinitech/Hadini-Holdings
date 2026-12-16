const menuButton = document.querySelector('.mobile-menu-toggle');
const navigation = document.querySelector('.nav-container');

function closeMenu(restoreFocus = false) {
    menuButton.classList.remove('active');
    menuButton.setAttribute('aria-expanded', 'false');
    navigation.classList.remove('active');
    document.body.classList.remove('menu-open');
    if (restoreFocus) menuButton.focus();
}

menuButton.addEventListener('click', () => {
    const isOpen = menuButton.getAttribute('aria-expanded') !== 'true';
    menuButton.classList.toggle('active', isOpen);
    menuButton.setAttribute('aria-expanded', String(isOpen));
    navigation.classList.toggle('active', isOpen);
    document.body.classList.toggle('menu-open', isOpen);
});

navigation.querySelectorAll('a').forEach(link => {
    link.addEventListener('click', () => closeMenu());
});

document.addEventListener('keydown', event => {
    if (event.key === 'Escape' && navigation.classList.contains('active')) {
        closeMenu(true);
    }
});

window.addEventListener('resize', () => {
    if (window.innerWidth > 768) closeMenu();
});
