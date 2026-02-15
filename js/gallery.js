// ========================================
// Gallery - Dynamic Image Loading & Lightbox
// ========================================

const galleryGrid = document.querySelector('.gallery-grid');
const lightbox = document.getElementById('lightbox');
const lightboxImg = document.getElementById('lightbox-img');
const lightboxClose = document.getElementById('lightbox-close');

// Gallery images array
const galleryImages = [
    'gallery/image_1.webp',
    'gallery/image_2.webp',
    'gallery/image_3.webp',
    'gallery/image_4.webp',
    'gallery/image_5.webp',
    'gallery/image_6.webp',
    'gallery/image_7.avif',
    'gallery/image_8.avif',
    'gallery/image_9.avif',
    'gallery/image_10.avif',
    'gallery/image_11.avif',
    'gallery/image_12.jpg'
];

// Load gallery images dynamically
function loadGallery() {
    if (!galleryGrid) return;
    
    galleryGrid.innerHTML = '';
    
    galleryImages.forEach((imagePath, index) => {
        const galleryItem = document.createElement('div');
        galleryItem.className = 'gallery-item';
        galleryItem.innerHTML = `
            <img src="${imagePath}" alt="Ithihas Dental Clinic - Gallery Image ${index + 1}" loading="lazy">
            <div class="gallery-overlay">
                <span></span>
            </div>
        `;
        
        // Add click event to open lightbox
        galleryItem.addEventListener('click', () => {
            openLightbox(imagePath);
        });
        
        galleryGrid.appendChild(galleryItem);
    });
}

// Open lightbox
function openLightbox(imageSrc) {
    if (lightbox && lightboxImg) {
        lightboxImg.src = imageSrc;
        lightbox.classList.add('active');
        document.body.style.overflow = 'hidden';
    }
}

// Close lightbox
function closeLightbox() {
    if (lightbox) {
        lightbox.classList.remove('active');
        document.body.style.overflow = 'auto';
    }
}

// Event listeners
if (lightboxClose) {
    lightboxClose.addEventListener('click', closeLightbox);
}

if (lightbox) {
    lightbox.addEventListener('click', (e) => {
        if (e.target === lightbox) {
            closeLightbox();
        }
    });
}

// Close lightbox with Escape key
document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && lightbox && lightbox.classList.contains('active')) {
        closeLightbox();
    }
});

// Initialize gallery
document.addEventListener('DOMContentLoaded', loadGallery);
