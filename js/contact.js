// ========================================
// Contact Form Validation & Handling
// ========================================

const contactForm = document.getElementById('contactForm');

if (contactForm) {
    contactForm.addEventListener('submit', function(e) {
        e.preventDefault();
        
        // Get form values
        const name = document.getElementById('contact-name').value.trim();
        const email = document.getElementById('contact-email').value.trim();
        const phone = document.getElementById('contact-phone').value.trim();
        const subject = document.getElementById('contact-subject').value.trim();
        const message = document.getElementById('contact-message').value.trim();
        
        // Validation
        let isValid = true;
        let errors = [];
        
        // Name validation
        if (name.length < 2) {
            errors.push('Please enter a valid name');
            isValid = false;
        }
        
        // Email validation
        const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        if (!emailRegex.test(email)) {
            errors.push('Please enter a valid email address');
            isValid = false;
        }
        
        // Phone validation
        const phoneRegex = /^[0-9]{10}$/;
        if (phone && !phoneRegex.test(phone)) {
            errors.push('Please enter a valid 10-digit phone number');
            isValid = false;
        }
        
        // Subject validation
        if (subject.length < 3) {
            errors.push('Please enter a subject');
            isValid = false;
        }
        
        // Message validation
        if (message.length < 10) {
            errors.push('Please enter a message (at least 10 characters)');
            isValid = false;
        }
        
        // Show errors or submit
        if (!isValid) {
            alert('Please fix the following errors:\n\n' + errors.join('\n'));
            return;
        }
        
        // Here you would typically send the data to a server
        console.log('Contact form submitted:', { name, email, phone, subject, message });
        
        // Show success modal
        showSuccessModal();
        
        // Reset form
        contactForm.reset();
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
window.addEventListener('click', (e) => {
    const successModal = document.getElementById('successModal');
    if (e.target === successModal) {
        closeSuccessModal();
    }
});

// Phone number input - only allow numbers
const contactPhoneInput = document.getElementById('contact-phone');
if (contactPhoneInput) {
    contactPhoneInput.addEventListener('input', function(e) {
        this.value = this.value.replace(/[^0-9]/g, '');
        if (this.value.length > 10) {
            this.value = this.value.slice(0, 10);
        }
    });
}
