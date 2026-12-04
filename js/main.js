/* =========================================
   VESPERA RAIN HOTEL
   SHARED SCRIPT (all pages)
========================================= */

document.addEventListener('DOMContentLoaded', () => {

    /* ---- 1. Footer: current year ---- */
    const yearSlot = document.getElementById('footerYear');
    if (yearSlot) {
        yearSlot.textContent = new Date().getFullYear();
    }

    /* ---- 2. Subtle scroll reveal for section blocks ---- */
    const revealTargets = document.querySelectorAll('.reveal');

    if (revealTargets.length && 'IntersectionObserver' in window) {

        const observer = new IntersectionObserver((entries) => {
            entries.forEach((entry) => {
                if (entry.isIntersecting) {
                    entry.target.classList.add('revealed');
                    observer.unobserve(entry.target);
                }
            });
        }, { threshold: 0.15 });

        revealTargets.forEach((el) => observer.observe(el));
    } else {
        revealTargets.forEach((el) => el.classList.add('revealed'));
    }

});
