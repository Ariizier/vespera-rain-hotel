/* =========================================
   VESPERA RAIN HOTEL
   DASHBOARD — Chart.js implementations
   Uses centralized sample dataset from data.js
========================================= */

document.addEventListener('DOMContentLoaded', () => {

    // Load centralized sample data
    const data = window.VESPEA_DATA || {};

    // Populate KPI tiles from centralized data
    if (data.kpis) {
        const kpis = window.computeKPIs ? window.computeKPIs(data) : data.kpis;

        // Update all KPI tiles
        const statCards = document.querySelectorAll('.stat-card');
        if (statCards.length >= 4) {
            statCards[0].querySelector('h3').textContent = kpis.occupancyRate + '%'; // Occupancy
            statCards[1].querySelector('h3').textContent = kpis.arrivals;           // Arrivals
            statCards[2].querySelector('h3').textContent = kpis.departures;         // Departures
            statCards[3].querySelector('h3').textContent = kpis.cleaningTasks;      // Cleaning Tasks
        }
    }

    // Bar Chart: Weekly Occupancy
    const occCanvas = document.getElementById('occupancyChart');
    if (occCanvas && data.weeklyOccupancy) {
        // Chart height is controlled by the .chart-box container in CSS
        // (340px desktop / 280px mobile), with maintainAspectRatio: false.

        new Chart(occCanvas.getContext('2d'), {
            type: 'bar',
            data: {
                labels: data.weeklyOccupancy.labels,
                datasets: [{
                    label: 'Occupancy %',
                    data: data.weeklyOccupancy.data,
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
    if (statusCanvas && data.roomStatus) {
        // Chart height is controlled by the .chart-box container in CSS
        // (340px desktop / 280px mobile), with maintainAspectRatio: false.

        new Chart(statusCanvas.getContext('2d'), {
            type: 'doughnut',
            data: {
                labels: data.roomStatus.labels,
                datasets: [{
                    data: data.roomStatus.data,
                    backgroundColor: data.roomStatus.colors,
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
