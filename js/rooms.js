/* =========================================
   VESPERA RAIN HOTEL
   ROOMS PAGE — search / filter / sort
========================================= */

const ROOMS = [
    {
        name: 'Standard Room',
        category: 'classic',
        categoryLabel: 'CLASSIC ACCOMMODATION',
        price: 2500,
        size: 24,
        guests: 2,
        bed: '1 Queen Bed',
        tag: 'COMFORT',
        image: 'https://images.unsplash.com/photo-1611892440504-42a792e24d32?auto=format&fit=crop&w=1000&q=85',
        alt: 'Elegant standard hotel bedroom with a queen bed',
        description: 'A comfortable and inviting space designed for a relaxing stay.'
    },
    {
        name: 'Deluxe Room',
        category: 'premium',
        categoryLabel: 'PREMIUM ACCOMMODATION',
        price: 3500,
        size: 32,
        guests: 2,
        bed: '1 King Bed',
        tag: 'POPULAR',
        image: 'https://images.unsplash.com/photo-1590490360182-c33d57733427?auto=format&fit=crop&w=1000&q=85',
        alt: 'Spacious deluxe hotel bedroom with a king bed',
        description: 'Experience additional space and elevated comfort throughout your stay.'
    },
    {
        name: 'Executive Suite',
        category: 'luxury',
        categoryLabel: 'LUXURY ACCOMMODATION',
        price: 5500,
        size: 48,
        guests: 3,
        bed: '1 King Bed + Lounge',
        tag: 'LUXURY',
        image: 'https://images.unsplash.com/photo-1601918774946-25832a4be0d6?auto=format&fit=crop&w=1000&q=85',
        alt: 'Luxury executive hotel suite with a separate lounge area',
        description: 'Discover spacious interiors and a more refined hotel experience.'
    },
    {
        name: 'Presidential Suite',
        category: 'signature',
        categoryLabel: 'SIGNATURE ACCOMMODATION',
        price: 8500,
        size: 75,
        guests: 4,
        bed: '2 King Beds + Dining',
        tag: 'SIGNATURE',
        image: 'https://images.unsplash.com/photo-1582719478250-c89cae4dc85b?auto=format&fit=crop&w=1000&q=85',
        alt: 'Grand presidential hotel suite with panoramic windows',
        description: 'Our finest address: sweeping views, dedicated dining, and pure indulgence.'
    },
    {
        name: 'Garden Twin Room',
        category: 'classic',
        categoryLabel: 'CLASSIC ACCOMMODATION',
        price: 2800,
        size: 27,
        guests: 2,
        bed: '2 Single Beds',
        tag: 'TWIN SHARE',
        image: 'https://images.unsplash.com/photo-1631049307264-da0ec9d70304?auto=format&fit=crop&w=1000&q=85',
        alt: 'Bright twin room with two single beds',
        description: 'Twin beds facing a private garden view — ideal for friends traveling together.'
    },
    {
        name: 'Family Loft Room',
        category: 'premium',
        categoryLabel: 'PREMIUM ACCOMMODATION',
        price: 4200,
        size: 38,
        guests: 4,
        bed: '1 Queen + 2 Single Beds',
        tag: 'FAMILY',
        image: 'https://images.unsplash.com/photo-1595576508898-0ad5c879a061?auto=format&fit=crop&w=1000&q=85',
        alt: 'Spacious family loft room with multiple beds',
        description: 'A loft-style space with a kids-friendly nook, built for the whole family.'
    },
    {
        name: 'Rainforest Villa',
        category: 'signature',
        categoryLabel: 'SIGNATURE ACCOMMODATION',
        price: 7200,
        size: 62,
        guests: 3,
        bed: '1 King Bed + Daybed',
        tag: 'PRIVATE VILLA',
        image: 'https://images.unsplash.com/photo-1520250497591-112f2f40a3f4?auto=format&fit=crop&w=1000&q=85',
        alt: 'Standalone villa surrounded by tropical greenery',
        description: 'A private villa wrapped in greenery, featuring an outdoor rain shower.'
    }
];

function formatPeso(amount) {
    return '₱' + amount.toLocaleString('en-PH');
}

function roomCardHTML(room) {
    return `
        <div class="room-card">
            <div class="room-image-wrapper">
                <img src="${room.image}" alt="${room.alt}">
                <span class="room-tag">${room.tag}</span>
            </div>
            <div class="room-card-content">
                <p class="room-category">${room.categoryLabel}</p>
                <h3>${room.name}</h3>
                <p>${room.description}</p>
                <p class="room-guests">
                    <i class="bi bi-person"></i>Up to ${room.guests} guests &nbsp;·&nbsp;
                    <i class="bi bi-door-open"></i>${room.size} m² &nbsp;·&nbsp;
                    <i class="bi bi-vector-pen"></i>${room.bed}
                </p>
                <div class="room-card-footer">
                    <div class="room-price">
                        <strong>${formatPeso(room.price)}</strong>
                        <span>/ night</span>
                    </div>
                    <a href="calculator.html" aria-label="Calculate a stay in the ${room.name}">
                        <i class="bi bi-calculator"></i>
                    </a>
                </div>
            </div>
        </div>
    `;
}

function renderRooms() {
    const grid = document.getElementById('roomsGrid');
    const empty = document.getElementById('roomsEmpty');
    if (!grid) return;

    const search = document.getElementById('roomSearch').value.trim().toLowerCase();
    const category = document.getElementById('categoryFilter').value;
    const sort = document.getElementById('sortBy').value;

    let visible = ROOMS.filter((room) => {
        const matchesSearch =
            room.name.toLowerCase().includes(search) ||
            room.description.toLowerCase().includes(search) ||
            room.bed.toLowerCase().includes(search);
        const matchesCategory = category === 'all' || room.category === category;
        return matchesSearch && matchesCategory;
    });

    visible.sort((a, b) => {
        switch (sort) {
            case 'price-desc': return b.price - a.price;
            case 'name-asc':   return a.name.localeCompare(b.name);
            case 'size-desc':  return b.size - a.size;
            default:           return a.price - b.price;
        }
    });

    grid.innerHTML = visible.length
        ? visible.map((room) => `<div class="col-md-6 col-lg-4">${roomCardHTML(room)}</div>`).join('')
        : '';

    empty.classList.toggle('d-none', visible.length > 0);
}

document.addEventListener('DOMContentLoaded', () => {
    const searchInput = document.getElementById('roomSearch');
    if (!searchInput) return; // not on the rooms page

    searchInput.addEventListener('input', renderRooms);
    document.getElementById('categoryFilter').addEventListener('change', renderRooms);
    document.getElementById('sortBy').addEventListener('change', renderRooms);

    renderRooms();
});
