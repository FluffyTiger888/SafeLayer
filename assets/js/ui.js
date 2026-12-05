// Mobile menu, toast, dialogs and scroll effects

function toggleMobileMenu() {
    const menu = document.getElementById('mobile-menu');
    menu.hidden = !menu.hidden;
    document.getElementById('menu-btn').setAttribute('aria-expanded', String(!menu.hidden));
}

let toastTimer = null;
function showToast(msg) {
    const banner = document.getElementById('toast-banner');
    document.getElementById('toast-text').textContent = msg;
    banner.classList.add('is-visible');
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => banner.classList.remove('is-visible'), 2600);
}

function openDialog(id) {
    const dialog = document.getElementById(id);
    if (!dialog.open) dialog.showModal();
}

function closeDialog(id) {
    const dialog = document.getElementById(id);
    if (dialog.open) dialog.close();
}

// The product groups on the home page drift slightly with the mouse
function initHeroDrift() {
    const hero = document.querySelector('.hero');
    if (!hero || !window.matchMedia('(pointer: fine) and (prefers-reduced-motion: no-preference)').matches) return;
    hero.addEventListener('pointermove', event => {
        const box = hero.getBoundingClientRect();
        const x = (event.clientX - box.left) / box.width - .5;
        const y = (event.clientY - box.top) / box.height - .5;
        hero.querySelectorAll('.group').forEach((group, index) => {
            group.style.setProperty('--px', (x * (index ? 26 : -18)).toFixed(1));
            group.style.setProperty('--py', (y * 12).toFixed(1));
        });
    });
}

function initPageEffects() {
    initHeroDrift();
    // Click on the dark backdrop closes a dialog
    document.querySelectorAll('dialog').forEach(dialog => {
        let pressedOutside = false;
        dialog.addEventListener('pointerdown', e => { pressedOutside = e.target === dialog; });
        dialog.addEventListener('click', e => {
            if (pressedOutside && e.target === dialog) dialog.close();
        });
    });

    const bar = document.getElementById('scroll-progress');
    const cta = document.getElementById('mobile-cta');

    function onScroll() {
        const max = document.documentElement.scrollHeight - window.innerHeight;
        bar.style.transform = `scaleX(${max > 0 ? window.scrollY / max : 0})`;
        if (cta) cta.classList.toggle('is-hidden', window.scrollY < 500);
    }
    window.addEventListener('scroll', onScroll, { passive: true });
    onScroll();

    if ('IntersectionObserver' in window) {
        document.documentElement.classList.add('js');
        const observer = new IntersectionObserver(entries => entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('is-in');
                observer.unobserve(entry.target);
            }
        }), { threshold: 0.15 });
        document.querySelectorAll('.reveal').forEach(el => observer.observe(el));
    }
}
