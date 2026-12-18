// js/motion.js
// Phones skip AOS (see AOS.init in index.html), so this gives them a lighter
// fade-up instead: one IntersectionObserver, opacity and transform only.
// Loaded after projects.js and case-studies.js so their cards are in the page.

function startMotion() {
    if (!window.matchMedia('(max-width: 767px) and (prefers-reduced-motion: no-preference)').matches) return;
    if (!('IntersectionObserver' in window)) return;

    const observer = new IntersectionObserver((entries) => {
        // Items that come into view together follow one another.
        entries.filter(e => e.isIntersecting).forEach((entry, i) => {
            entry.target.style.setProperty('--d', `${Math.min(i, 4) * 90}ms`);
            entry.target.classList.add('aos-animate');
            observer.unobserve(entry.target);
        });
    }, { rootMargin: '0px 0px -10% 0px' });

    document.querySelectorAll('section:not(#home) [data-aos]').forEach(el => observer.observe(el));
    document.documentElement.classList.add('motion');
}

document.addEventListener('DOMContentLoaded', startMotion);
