// ========================================
// Ithihas Dental Clinic - Main JavaScript
// ========================================

// Mobile Navigation Toggle
const navToggle = document.querySelector('.nav-toggle');
const navMenu = document.querySelector('.nav-menu');

if (navToggle) {
    navToggle.addEventListener('click', () => {
        navMenu.classList.toggle('active');
    });

    // Close menu when clicking on a link
    const navLinks = document.querySelectorAll('.nav-menu a');
    navLinks.forEach(link => {
        link.addEventListener('click', () => {
            navMenu.classList.remove('active');
        });
    });

    // Close menu when clicking outside
    document.addEventListener('click', (e) => {
        if (!navToggle.contains(e.target) && !navMenu.contains(e.target)) {
            navMenu.classList.remove('active');
        }
    });
}

// Set Active Navigation Link
function setActiveNav() {
    const currentPage = window.location.pathname.split('/').pop() || 'index.html';
    const navLinks = document.querySelectorAll('.nav-menu a');

    navLinks.forEach(link => {
        const linkPage = link.getAttribute('href');
        if (linkPage === currentPage || (currentPage === '' && linkPage === 'index.html')) {
            link.classList.add('active');
        }
    });
}

setActiveNav();

// Smooth Scroll for Anchor Links
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        e.preventDefault();
        const target = document.querySelector(this.getAttribute('href'));
        if (target) {
            target.scrollIntoView({
                behavior: 'smooth',
                block: 'start'
            });
        }
    });
});

// Scroll Animation - Fade In Elements
const observerOptions = {
    threshold: 0.1,
    rootMargin: '0px 0px -50px 0px'
};

const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.classList.add('fade-in');
            observer.unobserve(entry.target);
        }
    });
}, observerOptions);

// Observe cards and sections
document.addEventListener('DOMContentLoaded', () => {
    const animatedElements = document.querySelectorAll('.card, .service-card, .doctor-card, .testimonial-card, .section-title');
    animatedElements.forEach(el => {
        observer.observe(el);
    });
});

// Current Year in Footer
const yearElement = document.querySelector('.current-year');
if (yearElement) {
    yearElement.textContent = new Date().getFullYear();
}

// Enquire Modal Functionality
const enquireModal = document.getElementById('enquireModal');
const openModalButtons = document.querySelectorAll('.open-enquire-modal');
const closeModalButton = document.querySelector('.modal-close');

// Open modal
openModalButtons.forEach(button => {
    button.addEventListener('click', (e) => {
        e.preventDefault();
        enquireModal.style.display = 'block';
        document.body.style.overflow = 'hidden'; // Prevent background scrolling
    });
});

// Check if URL has #enquire hash and open modal
if (window.location.hash === '#enquire' && enquireModal) {
    enquireModal.style.display = 'block';
    document.body.style.overflow = 'hidden';
    // Remove hash from URL without reloading
    history.replaceState(null, null, ' ');
}

// Close modal
if (closeModalButton) {
    closeModalButton.addEventListener('click', () => {
        enquireModal.style.display = 'none';
        document.body.style.overflow = 'auto';
    });
}

// Close modal when clicking outside
window.addEventListener('click', (e) => {
    if (e.target === enquireModal) {
        enquireModal.style.display = 'none';
        document.body.style.overflow = 'auto';
    }
});

// Handle enquire form submission
const enquireForm = document.getElementById('enquireForm');
if (enquireForm) {
    enquireForm.addEventListener('submit', (e) => {
        e.preventDefault();

        // Get form values
        const name = document.getElementById('enquire-name').value;
        const email = document.getElementById('enquire-email').value;
        const phone = document.getElementById('enquire-phone').value;
        const subject = document.getElementById('enquire-subject').value;
        const message = document.getElementById('enquire-message').value;

        // Here you would typically send the data to a server
        console.log('Enquiry submitted:', { name, email, phone, subject, message });

        // Close enquire modal
        enquireModal.style.display = 'none';

        // Reset form
        enquireForm.reset();

        // Show success modal after a short delay
        setTimeout(() => {
            showSuccessModal();
        }, 300);
    });
}

// Show/Close Success Modal Functions
function showSuccessModal() {
    const successModal = document.getElementById('successModal');
    if (successModal) {
        successModal.style.display = 'block';
        document.body.style.overflow = 'hidden';
    }
}

function closeSuccessModal() {
    const successModal = document.getElementById('successModal');
    if (successModal) {
        successModal.style.display = 'none';
        document.body.style.overflow = 'auto';
    }
}

// Close success modal when clicking outside
document.addEventListener('click', (e) => {
    const successModal = document.getElementById('successModal');
    if (e.target === successModal) {
        closeSuccessModal();
    }
});
// ========================================
// Hero Image Slideshow
// ========================================
function initHeroSlideshow() {
    const slides = document.querySelectorAll('.hero-slide');
    if (slides.length === 0) return;

    let currentSlide = 0;

    function showNextSlide() {
        // Remove active class from current slide
        slides[currentSlide].classList.remove('active');

        // Move to next slide
        currentSlide = (currentSlide + 1) % slides.length;

        // Add active class to new current slide
        slides[currentSlide].classList.add('active');
    }

    // Change slide every 4 seconds
    setInterval(showNextSlide, 4000);
}

// Initialize slideshow when DOM is loaded
document.addEventListener('DOMContentLoaded', initHeroSlideshow);

// FAQ Accordion Functionality
function toggleFAQ(element) {
    const faqItem = element.parentElement;
    const faqGrid = faqItem.parentElement;
    const allFaqItems = faqGrid.querySelectorAll('.faq-item');
    
    // Close all FAQ items
    allFaqItems.forEach(item => {
        if (item !== faqItem) {
            item.classList.remove('active');
        }
    });
    
    // Toggle the clicked FAQ item
    faqItem.classList.toggle('active');
}