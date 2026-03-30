/* ========================================
   LOADING SCREEN
   ======================================== */

const loadingScreen = document.getElementById('loadingScreen');

// Hide loading screen when page fully loads
window.addEventListener('load', () => {
    setTimeout(() => {
        loadingScreen.classList.add('hidden');
    }, 500);
});

// Fallback: hide loading screen after 3 seconds if page doesn't load
setTimeout(() => {
    if (!loadingScreen.classList.contains('hidden')) {
        loadingScreen.classList.add('hidden');
    }
}, 3000);

/* ========================================
   MOBILE MENU TOGGLE
   ======================================== */

const mobileMenuToggle = document.getElementById('mobileMenuToggle');
const navMenu = document.getElementById('navMenu');
const navLinks = document.querySelectorAll('.nav-link');

mobileMenuToggle.addEventListener('click', () => {
    mobileMenuToggle.classList.toggle('active');
    navMenu.classList.toggle('active');
});

// Close mobile menu when a link is clicked
navLinks.forEach(link => {
    link.addEventListener('click', () => {
        mobileMenuToggle.classList.remove('active');
        navMenu.classList.remove('active');
    });
});

/* ========================================
   STICKY HEADER & ACTIVE NAV LINKS
   ======================================== */

const navbar = document.querySelector('.navbar');
const sections = document.querySelectorAll('section[id]');

window.addEventListener('scroll', () => {
    // Add shadow to navbar on scroll
    if (window.scrollY > 50) {
        navbar.style.boxShadow = '0 4px 16px rgba(0, 0, 0, 0.3)';
    } else {
        navbar.style.boxShadow = 'none';
    }

    // Update active nav link
    let current = '';
    sections.forEach(section => {
        const sectionTop = section.offsetTop;
        const sectionHeight = section.clientHeight;
        if (scrollY >= sectionTop - 200) {
            current = section.getAttribute('id');
        }
    });

    navLinks.forEach(link => {
        link.classList.remove('active');
        if (link.getAttribute('href') === `#${current}`) {
            link.classList.add('active');
        }
    });
});

/* ========================================
   SCROLL ANIMATIONS
   ======================================== */

const observerOptions = {
    threshold: 0.1,
    rootMargin: '0px 0px -50px 0px'
};

const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.style.opacity = '1';
            entry.target.style.transform = 'translateY(0)';
            entry.target.classList.add('active');
        }
    });
}, observerOptions);

// Observe all fade-in-scroll elements
document.querySelectorAll('.fade-in-scroll').forEach(element => {
    observer.observe(element);
});

/* ========================================
   FORM VALIDATION
   ======================================== */

const quoteForm = document.getElementById('quoteForm');
const formInputs = {
    name: document.getElementById('name'),
    email: document.getElementById('email'),
    phone: document.getElementById('phone'),
    vehicle: document.getElementById('vehicle'),
    service: document.getElementById('service'),
    message: document.getElementById('message')
};

const formErrors = {
    name: document.getElementById('nameError'),
    email: document.getElementById('emailError'),
    phone: document.getElementById('phoneError'),
    vehicle: document.getElementById('vehicleError'),
    service: document.getElementById('serviceError'),
    message: document.getElementById('messageError')
};

const successMessage = document.getElementById('successMessage');
const errorMessage = document.getElementById('errorMessage');

// Validation functions
const validators = {
    name: (value) => {
        if (!value.trim()) return 'Name is required';
        if (value.trim().length < 2) return 'Name must be at least 2 characters';
        return '';
    },
    
    email: (value) => {
        if (!value.trim()) return 'Email is required';
        const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        if (!emailRegex.test(value)) return 'Please enter a valid email';
        return '';
    },
    
    phone: (value) => {
        if (!value.trim()) return 'Phone number is required';
        const phoneRegex = /^[0-9\-\+\s\(\)]{10,}$/;
        if (!phoneRegex.test(value)) return 'Please enter a valid phone number';
        return '';
    },
    
    vehicle: (value) => {
        if (!value.trim()) return 'Vehicle make/model is required';
        if (value.trim().length < 3) return 'Please provide a valid vehicle name';
        return '';
    },
    
    service: (value) => {
        if (!value) return 'Please select a service';
        return '';
    },
    
    message: (value) => {
        if (value.trim().length > 0 && value.trim().length < 10) {
            return 'Message must be at least 10 characters';
        }
        return '';
    }
};

// Clear error on input
Object.keys(formInputs).forEach(key => {
    formInputs[key].addEventListener('focus', () => {
        formInputs[key].classList.remove('error');
        formErrors[key].classList.remove('show');
    });
});

// Form submission
quoteForm.addEventListener('submit', (e) => {
    e.preventDefault();
    
    // Clear previous messages
    successMessage.classList.remove('show');
    errorMessage.classList.remove('show');
    
    // Validate all fields
    let isValid = true;
    Object.keys(formInputs).forEach(key => {
        const error = validators[key](formInputs[key].value);
        
        if (error) {
            isValid = false;
            formInputs[key].classList.add('error');
            formErrors[key].textContent = error;
            formErrors[key].classList.add('show');
        } else {
            formInputs[key].classList.remove('error');
            formErrors[key].classList.remove('show');
        }
    });
    
    if (isValid) {
        // Form is valid - show success message
        successMessage.classList.add('show');
        
        // Collect form data
        const formData = {
            name: formInputs.name.value,
            email: formInputs.email.value,
            phone: formInputs.phone.value,
            vehicle: formInputs.vehicle.value,
            service: formInputs.service.value,
            message: formInputs.message.value,
            timestamp: new Date().toLocaleString()
        };
        
        // Log form data (in production, send to backend)
        console.log('Form submitted:', formData);
        
        // Save to localStorage for demo purposes
        const submissions = JSON.parse(localStorage.getItem('formSubmissions') || '[]');
        submissions.push(formData);
        localStorage.setItem('formSubmissions', JSON.stringify(submissions));
        
        // Reset form
        setTimeout(() => {
            quoteForm.reset();
            successMessage.classList.remove('show');
        }, 3000);
    }
});

/* ========================================
   SMOOTH SCROLL ENHANCEMENT
   ======================================== */

document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        const href = this.getAttribute('href');
        if (href !== '#' && document.querySelector(href)) {
            e.preventDefault();
            // Smooth scroll with offset for sticky navbar
            const element = document.querySelector(href);
            const offsetTop = element.offsetTop - 80;
            
            window.scrollTo({
                top: offsetTop,
                behavior: 'smooth'
            });
        }
    });
});

/* ========================================
   PERFORMANCE OPTIMIZATION
   ======================================== */

// Debounce function for scroll events
function debounce(func, wait) {
    let timeout;
    return function executedFunction(...args) {
        const later = () => {
            clearTimeout(timeout);
            func(...args);
        };
        clearTimeout(timeout);
        timeout = setTimeout(later, wait);
    };
}

// Optional: Add more sophisticated scroll-triggered animations
window.addEventListener('load', () => {
    // Trigger initial animations for elements already in view
    document.querySelectorAll('.fade-in-scroll').forEach(element => {
        const rect = element.getBoundingClientRect();
        if (rect.top < window.innerHeight && rect.bottom > 0) {
            element.style.opacity = '1';
            element.style.transform = 'translateY(0)';
            element.classList.add('active');
        }
    });
});

/* ========================================
   ACCESSIBILITY IMPROVEMENTS
   ======================================== */

// Keyboard navigation for mobile menu
document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') {
        mobileMenuToggle.classList.remove('active');
        navMenu.classList.remove('active');
    }
});

/* ========================================
   FORM INTERACTION ENHANCEMENTS
   ======================================== */

// Add focus states for better UX
Object.values(formInputs).forEach(input => {
    input.addEventListener('blur', function() {
        if (this.value.trim()) {
            this.style.backgroundColor = 'rgba(255, 255, 255, 0.05)';
        }
    });
});

/* ========================================
   LAZY LOADING IMAGES (Optional Enhancement)
   ======================================== */

if ('IntersectionObserver' in window) {
    const imageObserver = new IntersectionObserver((entries, observer) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                const img = entry.target;
                img.src = img.dataset.src;
                img.classList.remove('lazy');
                imageObserver.unobserve(img);
            }
        });
    });

    document.querySelectorAll('img[data-src]').forEach(img => imageObserver.observe(img));
}

/* ========================================
   PAGE LOAD ANIMATION
   ======================================== */

window.addEventListener('load', () => {
    // Add a small animation when page fully loads
    document.body.style.opacity = '1';
});

// Initialize with page load
document.body.style.opacity = '0.98';

/* ========================================
   MOBILE OPTIMIZATION & TOUCH HANDLING
   ======================================== */

// Prevent double-tap zoom on buttons and links
document.addEventListener('touchend', (e) => {
    if (e.target.tagName === 'BUTTON' || e.target.tagName === 'A') {
        e.preventDefault();
        e.target.click();
    }
}, false);

// Improve touch targets for mobile
const touchTargets = document.querySelectorAll('.nav-link, .cta-button, .submit-button, .form-input');
touchTargets.forEach(target => {
    // Ensure minimum 44px touch target for accessibility
    const computedStyle = window.getComputedStyle(target);
    const minHeight = parseInt(computedStyle.height);
    if (minHeight < 44) {
        target.style.minHeight = '44px';
        target.style.display = 'flex';
        target.style.alignItems = 'center';
        target.style.justifyContent = 'center';
    }
});

// Improve form input behavior on iOS
Object.values(formInputs).forEach(input => {
    if (input) {
        input.addEventListener('focus', () => {
            // Prevent iOS zoom on focus
            input.style.fontSize = '16px';
        });
        
        input.addEventListener('blur', () => {
            // Reset after losing focus
            input.style.fontSize = '';
        });
    }
});

// Handle viewport height changes (keyboard opening/closing on mobile)
let lastHeight = window.innerHeight;
window.addEventListener('resize', () => {
    const newHeight = window.innerHeight;
    
    // Detect keyboard opening/closing
    if (Math.abs(lastHeight - newHeight) > 50) {
        lastHeight = newHeight;
    }
});
