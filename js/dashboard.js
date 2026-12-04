/* =========================================
   VESPERA RAIN HOTEL
   DASHBOARD — Chart.js implementations
========================================= */

document.addEventListener('DOMContentLoaded', () => {

    // Bar Chart: Weekly Occupancy
    const occCanvas = document.getElementById('occupancyChart');
    if (occCanvas) {
        // Fix for "stretching very long": set a specific container height
        occCanvas.parentNode.style.height = '300px';

        new Chart(occCanvas.getContext('2d'), {
            type: 'bar',
            data: {
                labels: ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'],
                datasets: [{
                    label: 'Occupancy %',
                    data: [65, 70, 75, 82, 95, 98, 90],
                    backgroundColor: '#C3A46D',
                    borderRadius: 4
                }]
            },
            options: {
                responsive: true,
                maintainAspectRatio: false,
                plugins: { legend: { display: false } },
                scales: {
                    y: { beginAtZero: true, max: 100 }
                }
            }
        });
    }

    // Doughnut Chart: Room Status
    const statusCanvas = document.getElementById('statusChart');
    if (statusCanvas) {
        // Fix for "stretching very long": set a specific container height
        statusCanvas.parentNode.style.height = '300px';

        new Chart(statusCanvas.getContext('2d'), {
            type: 'doughnut',
            data: {
                labels: ['Vacant Clean', 'Occupied', 'Cleaning'],
                datasets: [{
                    data: [25, 60, 15],
                    backgroundColor: ['#1D3028', '#C3A46D', '#E9E2D5'],
                    borderWidth: 0
                }]
            },
            options: {
                responsive: true,
                maintainAspectRatio: false,
                plugins: { legend: { position: 'bottom' } }
            }
        });
    }

});
