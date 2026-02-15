// ========================================
// Appointment Form Validation & Handling
// ========================================

const appointmentForm = document.getElementById('appointmentForm');

if (appointmentForm) {
    appointmentForm.addEventListener('submit', function(e) {
        e.preventDefault();
        
        // Get form values
        const name = document.getElementById('name').value.trim();
        const phone = document.getElementById('phone').value.trim();
        const email = document.getElementById('email').value.trim();
        const service = document.getElementById('service').value;
        const doctor = document.getElementById('doctor').value;
        const date = document.getElementById('date').value;
        const time = document.getElementById('time').value;
        
        // Validation
        let isValid = true;
        let errors = [];
        
        // Name validation
        if (name.length < 2) {
            errors.push('Please enter a valid name');
            isValid = false;
        }
        
        // Phone validation (10 digits)
        const phoneRegex = /^[0-9]{10}$/;
        if (!phoneRegex.test(phone)) {
            errors.push('Please enter a valid 10-digit phone number');
            isValid = false;
        }
        
        // Email validation
        const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        if (!emailRegex.test(email)) {
            errors.push('Please enter a valid email address');
            isValid = false;
        }
        
        // Service selection
        if (!service) {
            errors.push('Please select a service');
            isValid = false;
        }
        
        // Doctor selection
        if (!doctor) {
            errors.push('Please select a doctor');
            isValid = false;
        }
        
        // Date validation
        if (!date) {
            errors.push('Please select a date');
            isValid = false;
        } else {
            const selectedDate = new Date(date);
            const today = new Date();
            today.setHours(0, 0, 0, 0);
            
            if (selectedDate < today) {
                errors.push('Please select a future date');
                isValid = false;
            }
        }
        
        // Time validation
        if (!time) {
            errors.push('Please select a time');
            isValid = false;
        }
        
        // Show errors or submit
        if (!isValid) {
            alert('Please fix the following errors:\n\n' + errors.join('\n'));
            return;
        }
        
        // Here you would typically send the data to a server
        console.log('Appointment booked:', { name, phone, email, service, doctor, date, time });
        
        // Show success modal
        showSuccessModal();
        
        // Reset form
        appointmentForm.reset();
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

// Set minimum date to today
const dateInput = document.getElementById('date');
if (dateInput) {
    const today = new Date().toISOString().split('T')[0];
    dateInput.setAttribute('min', today);
}

// Phone number input - only allow numbers
const phoneInput = document.getElementById('phone');
if (phoneInput) {
    phoneInput.addEventListener('input', function(e) {
        this.value = this.value.replace(/[^0-9]/g, '');
        if (this.value.length > 10) {
            this.value = this.value.slice(0, 10);
        }
    });
}
