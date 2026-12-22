/* ========================================
   Ajriani Mazzanine - Main JavaScript
   ======================================== */

const SELLERS = [
    { name: 'Novum', phone: '628881456390', label: '+62 888-1456-390' },
    { name: 'Aditiya', phone: '6281280365054', label: '+62 812-8036-5054' },
];

const LOCATION = {
    title: 'Ajriani Mazzanine Town House',
    address: 'Bogor, Jawa Barat',
    fullAddress: 'Perumahan Ajriani Mazzanine Town House, Bogor, Jawa Barat',
    directions: [
        'Dari Jakarta: Ambil Tol Jagorawi, keluar pintu Bogor, lalu menuju arah pusat kota Bogor.',
        'Ikuti jalan utama menuju lokasi perumahan (sekitar 15–20 menit dari pintu tol).',
        'Perumahan berada di sisi jalan — cari papan nama Ajriani Mazzanine Town House.',
    ],
    lat: -6.621250,
    lng: 106.765101,
};

document.addEventListener('DOMContentLoaded', () => {
    initNavbar();
    initSmoothScroll();
    initWhatsAppLinks();
    initLocationLinks();
});

function initNavbar() {
    const navToggle = document.getElementById('navToggle');
    const navMenu = document.getElementById('navMenu');

    if (!navToggle || !navMenu) return;

    navToggle.addEventListener('click', () => {
        navToggle.classList.toggle('active');
        navMenu.classList.toggle('active');
    });

    navMenu.querySelectorAll('.nav-link').forEach(link => {
        link.addEventListener('click', () => {
            navToggle.classList.remove('active');
            navMenu.classList.remove('active');
        });
    });

    document.addEventListener('click', (e) => {
        if (!navToggle.contains(e.target) && !navMenu.contains(e.target)) {
            navToggle.classList.remove('active');
            navMenu.classList.remove('active');
        }
    });
}

function initSmoothScroll() {
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', (e) => {
            const href = anchor.getAttribute('href');
            if (!href || href === '#') return;

            const target = document.querySelector(href);
            if (!target) return;

            e.preventDefault();
            const navHeight = document.querySelector('.navbar')?.offsetHeight || 0;
            const top = target.getBoundingClientRect().top + window.scrollY - navHeight;
            window.scrollTo({ top, behavior: 'smooth' });
        });
    });
}

function initWhatsAppLinks() {
    document.querySelectorAll('[data-wa]').forEach(el => {
        el.addEventListener('click', (e) => {
            e.preventDefault();
            openWhatsApp(el.dataset.wa || undefined);
        });
    });
}

function initLocationLinks() {
    document.querySelectorAll('[data-location]').forEach(el => {
        el.addEventListener('click', (e) => {
            e.preventDefault();
            showLocationPopup();
        });
    });
}

function openWhatsApp(message) {
    const text = message || 'Halo, saya ingin bertanya tentang Ajriani Mazzanine Town House.';
    showSellerPopup(text);
}

function openWhatsAppDirect(phone, message) {
    window.open(`https://wa.me/${phone}?text=${encodeURIComponent(message)}`, '_blank');
}

function showSellerPopup(message) {
    const existing = document.getElementById('waSellerModal');
    if (existing) existing.remove();

    const overlay = document.createElement('div');
    overlay.id = 'waSellerModal';
    overlay.className = 'wa-modal-overlay';
    overlay.innerHTML = `
        <div class="wa-modal" role="dialog" aria-labelledby="waModalTitle" aria-modal="true">
            <button type="button" class="wa-modal-close" aria-label="Tutup">&times;</button>
            <h3 id="waModalTitle">Pilih Nomor WhatsApp</h3>
            <p class="wa-modal-subtitle">Silakan pilih sales yang ingin Anda hubungi</p>
            <ul class="wa-seller-list">
                ${SELLERS.map((seller, i) => `
                    <li>
                        <button type="button" class="wa-seller-btn" data-seller-index="${i}">
                            <span class="wa-seller-icon">💬</span>
                            <span class="wa-seller-info">
                                <strong>${seller.name}</strong>
                                <span>${seller.label}</span>
                            </span>
                            <span class="wa-seller-arrow">→</span>
                        </button>
                    </li>
                `).join('')}
            </ul>
        </div>
    `;

    document.body.appendChild(overlay);
    document.body.style.overflow = 'hidden';

    const close = () => {
        overlay.remove();
        document.body.style.overflow = '';
    };

    overlay.querySelector('.wa-modal-close').addEventListener('click', close);
    overlay.addEventListener('click', (e) => {
        if (e.target === overlay) close();
    });

    overlay.querySelectorAll('.wa-seller-btn').forEach(btn => {
        btn.addEventListener('click', () => {
            const seller = SELLERS[btn.dataset.sellerIndex];
            close();
            openWhatsAppDirect(seller.phone, message);
        });
    });

    document.addEventListener('keydown', function onEsc(e) {
        if (e.key === 'Escape') {
            close();
            document.removeEventListener('keydown', onEsc);
        }
    });
}

function showLocationPopup() {
    const existing = document.getElementById('locationModal');
    if (existing) existing.remove();

    const { title, fullAddress, directions } = LOCATION;

    const overlay = document.createElement('div');
    overlay.id = 'locationModal';
    overlay.className = 'wa-modal-overlay';
    overlay.innerHTML = `
        <div class="wa-modal location-modal" role="dialog" aria-labelledby="locationModalTitle" aria-modal="true">
            <button type="button" class="wa-modal-close" aria-label="Tutup">&times;</button>
            <h3 id="locationModalTitle">📍 ${title}</h3>
            <p class="location-address">${fullAddress}</p>
            <div class="location-directions">
                <h4>Petunjuk Arah</h4>
                <ol>
                    ${directions.map(step => `<li>${step}</li>`).join('')}
                </ol>
            </div>
            <button type="button" class="btn btn-primary location-map-btn" id="openMapBtn">
                Buka di Google Maps / GPS
            </button>
        </div>
    `;

    document.body.appendChild(overlay);
    document.body.style.overflow = 'hidden';

    const close = () => {
        overlay.remove();
        document.body.style.overflow = '';
    };

    overlay.querySelector('.wa-modal-close').addEventListener('click', close);
    overlay.addEventListener('click', (e) => {
        if (e.target === overlay) close();
    });

    overlay.querySelector('#openMapBtn').addEventListener('click', () => {
        openLocationMaps();
    });

    document.addEventListener('keydown', function onEsc(e) {
        if (e.key === 'Escape') {
            close();
            document.removeEventListener('keydown', onEsc);
        }
    });
}

function openLocationMaps() {
    const { lat, lng, title } = LOCATION;
    const isMobile = /Android|iPhone|iPad|iPod/i.test(navigator.userAgent);
    const query = encodeURIComponent(`${title}, Bogor`);

    if (isMobile && lat && lng) {
        window.open(`https://www.google.com/maps/dir/?api=1&destination=${lat},${lng}`, '_blank');
    } else if (lat && lng) {
        window.open(`https://www.google.com/maps/search/?api=1&query=${lat},${lng}`, '_blank');
    } else {
        window.open(`https://www.google.com/maps/search/?api=1&query=${query}`, '_blank');
    }
}

function formatRupiah(amount) {
    return new Intl.NumberFormat('id-ID', {
        style: 'currency',
        currency: 'IDR',
        minimumFractionDigits: 0
    }).format(amount);
}

function showNotification(message, type = 'success') {
    const existing = document.querySelector('.notification');
    if (existing) existing.remove();

    const notification = document.createElement('div');
    notification.className = `notification notification-${type}`;
    notification.textContent = message;

    Object.assign(notification.style, {
        position: 'fixed',
        top: '90px',
        right: '20px',
        padding: '14px 24px',
        borderRadius: '8px',
        color: '#fff',
        fontFamily: "'Poppins', sans-serif",
        fontSize: '0.9rem',
        fontWeight: '500',
        zIndex: '9999',
        transform: 'translateX(120%)',
        transition: 'transform 0.3s ease',
        backgroundColor: type === 'success' ? '#6d28d9' : '#dc2626',
        boxShadow: '0 4px 16px rgba(0,0,0,0.15)'
    });

    document.body.appendChild(notification);

    requestAnimationFrame(() => {
        notification.style.transform = 'translateX(0)';
    });

    setTimeout(() => {
        notification.style.transform = 'translateX(120%)';
        setTimeout(() => notification.remove(), 300);
    }, 3000);
}
