/* =========================================
   VESPERA RAIN HOTEL
   HOUSEKEEPING CHECKLIST — live progress & status
========================================= */

document.addEventListener('DOMContentLoaded', () => {
    const checkboxes = document.querySelectorAll('.hk-check');
    const fill = document.getElementById('progressFill');
    const percentLabel = document.getElementById('progressPercent');
    const badge = document.getElementById('roomStatusBadge');
    const resetBtn = document.getElementById('resetHkBtn');
    const msg = document.getElementById('completionMessage');

    if (!checkboxes.length) return;

    function updateProgress() {
        const total = checkboxes.length;
        let checked = 0;
        checkboxes.forEach((cb) => {
            if (cb.checked) checked++;
        });

        const percent = Math.round((checked / total) * 100);

        fill.style.width = percent + '%';
        percentLabel.textContent = percent + '%';

        // Update Status Badge
        badge.style.removeProperty('background-color');
        badge.style.removeProperty('color');

        if (percent === 0) {
            badge.className = 'hk-status-pill dirty';
            badge.textContent = 'STATUS: DIRTY';
            msg.classList.add('d-none');
        } else if (percent < 100) {
            badge.className = 'hk-status-pill progress-status';
            badge.textContent = 'STATUS: IN PROGRESS';
            msg.classList.add('d-none');
        } else {
            badge.className = 'hk-status-pill inspected';
            badge.textContent = 'STATUS: INSPECTED & READY';
            msg.classList.remove('d-none');
        }
    }

    checkboxes.forEach((cb) => {
        cb.addEventListener('change', updateProgress);
    });

    if (resetBtn) {
        resetBtn.addEventListener('click', () => {
            checkboxes.forEach((cb) => { cb.checked = false; });
            updateProgress();
        });
    }

    updateProgress();
});
