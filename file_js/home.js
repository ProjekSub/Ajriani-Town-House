/* ========================================
   Ajriani Mazzanine - Home Page JavaScript
   ======================================== */

const promotions = [
    {
        id: 1,
        name: 'Tipe 1 - Unit Melati',
        type: 'tipe36',
        price: 450000000,
        description: 'Rumah 1 lantai, 2 kamar tidur, 1 kamar mandi. Cocok untuk keluarga muda di Bogor.',
        image: 'Galery_img/kamar4.jpeg',
        badge: 'Best Seller'
    },
    {
        id: 2,
        name: 'Tipe 2 - Unit Anggrek',
        type: 'tipe45',
        price: 500000000,
        description: 'Rumah nyaman, 3 kamar tidur, ruang tamu luas, dapur modern, dan carport.',
        image: 'Galery_img/ruangTamu.jpeg',
        badge: 'Populer'
    }
];

const facilities = [
    {
        id: 1,
        name: 'Kamar Tidur',
        icon: '🛏️',
        slug: 'Kamar1',
        image: 'Galery_img/kamar1.jpeg',
        description: 'Kamar luas dan nyaman, cocok untuk istirahat keluarga setiap hari.'
    },
    {
        id: 2,
        name: 'Dapur',
        icon: '🍳',
        slug: 'Dapur',
        image: 'Galery_img/dapur.jpeg',
        description: 'Dapur sederhana dan praktis untuk kebutuhan memasak harian.'
    },
    {
        id: 3,
        name: 'Kamar Mandi',
        icon: '🚿',
        slug: 'Kamar_mandi',
        image: 'Galery_img/kamar2.jpeg',
        description: 'Kamar mandi bersih dengan layout rapi dan drainase baik.'
    },
    {
        id: 4,
        name: 'Ruang Tamu',
        icon: '🛋️',
        slug: 'Ruang1',
        image: 'Galery_img/ruangTamu.jpeg',
        description: 'Ruang tamu modern dan lapang untuk berkumpul bersama keluarga.'
    }
];

let filteredPromotions = [...promotions];
let activeType = null;

document.addEventListener('DOMContentLoaded', () => {
    renderPromotions(filteredPromotions);
    renderFacilities();
    initSearch();
    initSort();
    initUnitFilter();
});

function renderPromotions(items) {
    const grid = document.getElementById('promoGrid');
    if (!grid) return;

    if (items.length === 0) {
        grid.innerHTML = '<p class="no-results">Tidak ada promosi ditemukan.</p>';
        return;
    }

    grid.innerHTML = items.map(promo => `
        <div class="promo-card" data-id="${promo.id}">
            <div class="promo-image">
                <img src="${promo.image}" alt="${promo.name}" loading="lazy">
                ${promo.badge ? `<span class="promo-badge">${promo.badge}</span>` : ''}
            </div>
            <div class="promo-info">
                <span class="promo-type">${getTypeLabel(promo.type)}</span>
                <h3>${promo.name}</h3>
                <p>${promo.description}</p>
                <div class="promo-footer">
                    <div class="promo-price">
                        <span class="price-label">Mulai dari</span>
                        <span class="price-value">${formatRupiah(promo.price)}</span>
                    </div>
                    <button class="btn-info" onclick="contactSales(${promo.id})">Hubungi Sales</button>
                </div>
            </div>
        </div>
    `).join('');
}

function renderFacilities() {
    const grid = document.getElementById('facilitiesGrid');
    if (!grid) return;

    grid.innerHTML = facilities.map(facility => `
        <a href="fasilitas/${facility.slug}.html" class="facility-card">
            <div class="facility-thumb">
                <img src="${facility.image}" alt="${facility.name}" loading="lazy">
            </div>
            <div class="facility-body">
                <div class="facility-icon">${facility.icon}</div>
                <h3>${facility.name}</h3>
                <p>${facility.description}</p>
                <span class="facility-link">Lihat Rincian →</span>
            </div>
        </a>
    `).join('');
}

function getTypeLabel(type) {
    const labels = {
        tipe36: 'Tipe 1',
        tipe45: 'Tipe 2'
    };
    return labels[type] || type;
}

function initSearch() {
    const searchInput = document.getElementById('searchInput');
    if (!searchInput) return;
    searchInput.addEventListener('input', applyFilters);
}

function initSort() {
    const sortSelect = document.getElementById('sortSelect');
    if (!sortSelect) return;
    sortSelect.addEventListener('change', applyFilters);
}

function initUnitFilter() {
    document.querySelectorAll('.unit-card').forEach(card => {
        card.addEventListener('click', () => {
            const type = card.dataset.type;

            if (activeType === type) {
                activeType = null;
                resetUnitCards();
            } else {
                activeType = type;
                document.querySelectorAll('.unit-card').forEach(c => c.classList.remove('active'));
                card.classList.add('active');
            }

            applyFilters();

            const promo = document.getElementById('promosi');
            if (promo) {
                const navHeight = document.querySelector('.navbar')?.offsetHeight || 0;
                const top = promo.getBoundingClientRect().top + window.scrollY - navHeight;
                window.scrollTo({ top, behavior: 'smooth' });
            }
        });
    });
}

function resetUnitCards() {
    document.querySelectorAll('.unit-card').forEach(c => c.classList.remove('active'));
}

function applyFilters() {
    const searchTerm = (document.getElementById('searchInput')?.value || '').toLowerCase();
    const sortValue = document.getElementById('sortSelect')?.value || 'default';

    filteredPromotions = promotions.filter(p => {
        const matchSearch = p.name.toLowerCase().includes(searchTerm) ||
                           p.description.toLowerCase().includes(searchTerm);
        const matchType = !activeType || p.type === activeType;
        return matchSearch && matchType;
    });

    switch (sortValue) {
        case 'price-asc':
            filteredPromotions.sort((a, b) => a.price - b.price);
            break;
        case 'price-desc':
            filteredPromotions.sort((a, b) => b.price - a.price);
            break;
        case 'name':
            filteredPromotions.sort((a, b) => a.name.localeCompare(b.name));
            break;
    }

    renderPromotions(filteredPromotions);
}

function contactSales(promoId) {
    const promo = promotions.find(p => p.id === promoId);
    if (!promo) return;

    openWhatsApp(`Halo, saya tertarik dengan ${promo.name} (${formatRupiah(promo.price)}). Mohon info lebih lanjut.`);
}
