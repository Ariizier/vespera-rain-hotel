/* =========================================
   VESPERA RAIN HOTEL
   CENTRALIZED SAMPLE DATASET
   Single source of truth for dashboard KPIs and charts
========================================= */

const SAMPLE_DATA = {
    // KPI Tiles (computed from this dataset)
    kpis: {
        totalRooms: 50,
        occupiedRooms: 42,
        occupancyRate: 84,
        arrivals: 12,
        departures: 8,
        cleaningTasks: 5
    },

    // Weekly Occupancy Data for Bar Chart
    weeklyOccupancy: {
        labels: ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'],
        data: [65, 70, 75, 82, 95, 98, 90]
    },

    // Room Status Data for Doughnut Chart
    roomStatus: {
        labels: ['Vacant Clean', 'Occupied', 'Cleaning'],
        data: [25, 60, 15],
        colors: ['#1D3028', '#C3A46D', '#E9E2D5']
    }
};

// Helper to compute KPIs from centralized data (for future extensibility)
function computeKPIs(data) {
    const total = data.kpis.totalRooms;
    const occupied = data.kpis.occupiedRooms;
    return {
        occupancyRate: Math.round((occupied / total) * 100),
        ...data.kpis
    };
}

// Export for use in other modules (via global scope in static site)
window.VESPEA_DATA = SAMPLE_DATA;
window.computeKPIs = computeKPIs;