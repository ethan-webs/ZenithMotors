// Zenith Motors - Interactive JavaScript

// Global variables for car configuration
let currentRotation = 0;
let currentColor = 'midnight-black';
let currentWheels = 'standard';
let currentInterior = 'leather-black';

// Car configuration data
const carConfigs = {
    colors: {
        'midnight-black': {
            name: 'Midnight Black',
            image: 'car-midnight-black.jpg'
        },
        'arctic-white': {
            name: 'Arctic White',
            image: 'car-arctic-white.jpg'
        },
        'electric-blue': {
            name: 'Electric Blue',
            image: 'car-electric-blue.jpg'
        },
        'carbon-gray': {
            name: 'Carbon Gray',
            image: 'car-carbon-gray.jpg'
        }
    },
    wheels: {
        'standard': {
            name: 'Standard',
            image: 'car-wheels-standard.jpg'
        },
        'sport': {
            name: 'Sport',
            image: 'car-wheels-sport.jpg'
        },
        'performance': {
            name: 'Performance',
            image: 'car-wheels-performance.jpg'
        }
    },
    interiors: {
        'leather-black': {
            name: 'Black Leather'
        },
        'leather-white': {
            name: 'White Leather'
        },
        'carbon-fiber': {
            name: 'Carbon Fiber'
        }
    }
};

// Initialize when DOM is loaded
document.addEventListener('DOMContentLoaded', function() {
    initializeAnimations();
    initializeParallax();
    initializeCounters();
    initializeCarViewer();
    initializeSmoothScrolling();
    initializeFormValidation();
});

// Smooth scrolling for navigation links
function initializeSmoothScrolling() {
    const navLinks = document.querySelectorAll('a[href^="#"]');
    navLinks.forEach(link => {
        link.addEventListener('click', function(e) {
            e.preventDefault();
            const targetId = this.getAttribute('href');
            const targetElement = document.querySelector(targetId);
            
            if (targetElement) {
                const headerHeight = document.querySelector('.header').offsetHeight;
                const topBarHeight = document.querySelector('.top-bar').offsetHeight;
                const offsetTop = targetElement.offsetTop - headerHeight - topBarHeight - 20;
                
                window.scrollTo({
                    top: offsetTop,
                    behavior: 'smooth'
                });
            }
        });
    });
}

// Scroll to configurator function
function scrollToConfigurator() {
    const configurator = document.getElementById('configurator');
    const headerHeight = document.querySelector('.header').offsetHeight;
    const topBarHeight = document.querySelector('.top-bar').offsetHeight;
    const offsetTop = configurator.offsetTop - headerHeight - topBarHeight - 20;
    
    window.scrollTo({
        top: offsetTop,
        behavior: 'smooth'
    });
}

// Initialize car viewer functionality
function initializeCarViewer() {
    const carImage = document.getElementById('car-image');
    if (carImage) {
        // Preload car images
        preloadCarImages();
        
        // Initialize with default configuration
        updateCarImage();
    }
}

// Preload car images for smooth transitions
function preloadCarImages() {
    const imagesToPreload = [
        'car-midnight-black.jpg',
        'car-arctic-white.jpg',
        'car-electric-blue.jpg',
        'car-carbon-gray.jpg',
        'car-wheels-standard.jpg',
        'car-wheels-sport.jpg',
        'car-wheels-performance.jpg'
    ];
    
    imagesToPreload.forEach(src => {
        const img = new Image();
        img.src = src;
    });
}

// Rotate car function
function rotateCar(degrees) {
    currentRotation += degrees;
    const carImage = document.getElementById('car-image');
    if (carImage) {
        carImage.style.transform = `rotateY(${currentRotation}deg)`;
    }
}

// Change car color
function changeColor(colorKey) {
    currentColor = colorKey;
    updateActiveButton('color', colorKey);
    updateCarImage();
    updateSummary('selected-color', carConfigs.colors[colorKey].name);
}

// Change car wheels
function changeWheels(wheelKey) {
    currentWheels = wheelKey;
    updateActiveButton('wheel', wheelKey);
    updateCarImage();
    updateSummary('selected-wheels', carConfigs.wheels[wheelKey].name);
}

// Change car interior
function changeInterior(interiorKey) {
    currentInterior = interiorKey;
    updateActiveButton('interior', interiorKey);
    updateSummary('selected-interior', carConfigs.interiors[interiorKey].name);
}

// Update active button state
function updateActiveButton(type, key) {
    // Remove active class from all buttons of this type
    const buttons = document.querySelectorAll(`.${type}-btn`);
    buttons.forEach(btn => btn.classList.remove('active'));
    
    // Add active class to selected button
    const activeButton = document.querySelector(`[data-${type}="${key}"]`);
    if (activeButton) {
        activeButton.classList.add('active');
    }
}

// Update car image based on current configuration
function updateCarImage() {
    const carImage = document.getElementById('car-image');
    if (carImage) {
        // Create a composite image name based on configuration
        const imageSrc = `car-${currentColor}-${currentWheels}.jpg`;
        
        // Add loading effect
        carImage.style.opacity = '0.5';
        carImage.style.transform = 'scale(0.95)';
        
        // Update image source
        carImage.src = imageSrc;
        
        // Restore opacity and scale after image loads
        carImage.onload = function() {
            carImage.style.opacity = '1';
            carImage.style.transform = 'scale(1)';
        };
        
        // Fallback to default image if specific combination doesn't exist
        carImage.onerror = function() {
            carImage.src = 'svg/car-default.svg';
            carImage.style.opacity = '1';
            carImage.style.transform = 'scale(1)';
        };
    }
}

// Update configuration summary
function updateSummary(elementId, value) {
    const element = document.getElementById(elementId);
    if (element) {
        element.textContent = value;
    }
}

// Initialize animated counters
function initializeCounters() {
    const counters = document.querySelectorAll('.stat-number');
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                animateCounter(entry.target);
                observer.unobserve(entry.target);
            }
        });
    }, { threshold: 0.5 });
    
    counters.forEach(counter => observer.observe(counter));
}

// Animate counter numbers
function animateCounter(element) {
    const target = parseFloat(element.getAttribute('data-target'));
    const duration = 2000; // 2 seconds
    const increment = target / (duration / 16); // 60fps
    let current = 0;
    
    const timer = setInterval(() => {
        current += increment;
        if (current >= target) {
            current = target;
            clearInterval(timer);
        }
        
        // Format the number based on the target
        if (target < 10) {
            element.textContent = current.toFixed(1);
        } else {
            element.textContent = Math.floor(current).toLocaleString();
        }
    }, 16);
}

// Initialize parallax scrolling effects
function initializeParallax() {
    const parallaxElements = document.querySelectorAll('[data-parallax]');
    
    window.addEventListener('scroll', () => {
        const scrolled = window.pageYOffset;
        const rate = scrolled * -0.5;
        
        parallaxElements.forEach(element => {
            const speed = element.getAttribute('data-parallax');
            const yPos = -(scrolled * speed);
            element.style.transform = `translateY(${yPos}px)`;
        });
    });
}

// Initialize scroll animations
function initializeAnimations() {
    const animatedElements = document.querySelectorAll('.stat-card, .testimonial-card, .feature-content');
    
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.style.animation = 'fadeInUp 0.8s ease-out forwards';
                observer.unobserve(entry.target);
            }
        });
    }, { threshold: 0.1 });
    
    animatedElements.forEach(element => {
        element.style.opacity = '0';
        element.style.transform = 'translateY(30px)';
        observer.observe(element);
    });
}

// Initialize form validation
function initializeFormValidation() {
    const reservationForm = document.querySelector('.reservation-form');
    const reservationBtn = document.querySelector('.reservation-btn');
    
    if (reservationBtn) {
        reservationBtn.addEventListener('click', function(e) {
            e.preventDefault();
            validateReservationForm();
        });
    }
}

// Validate reservation form
function validateReservationForm() {
    const form = document.querySelector('.reservation-form');
    const inputs = form.querySelectorAll('input[required], select[required]');
    let isValid = true;
    
    inputs.forEach(input => {
        if (!input.value.trim()) {
            input.style.borderColor = '#ff4444';
            isValid = false;
        } else {
            input.style.borderColor = 'rgba(255, 255, 255, 0.3)';
        }
    });
    
    if (isValid) {
        showReservationSuccess();
    } else {
        showReservationError();
    }
}

// Show reservation success message
function showReservationSuccess() {
    const reservationBtn = document.querySelector('.reservation-btn');
    const originalText = reservationBtn.textContent;
    
    reservationBtn.textContent = 'Reservation Submitted!';
    reservationBtn.style.backgroundColor = '#28a745';
    
    setTimeout(() => {
        reservationBtn.textContent = originalText;
        reservationBtn.style.backgroundColor = '';
    }, 3000);
}

// Show reservation error message
function showReservationError() {
    const reservationBtn = document.querySelector('.reservation-btn');
    const originalText = reservationBtn.textContent;
    
    reservationBtn.textContent = 'Please fill all fields';
    reservationBtn.style.backgroundColor = '#dc3545';
    
    setTimeout(() => {
        reservationBtn.textContent = originalText;
        reservationBtn.style.backgroundColor = '';
    }, 3000);
}

// Header scroll effect
window.addEventListener('scroll', function() {
    const header = document.querySelector('.header');
    const scrolled = window.pageYOffset;
    
    if (scrolled > 100) {
        header.style.backgroundColor = 'rgba(0, 0, 0, 0.98)';
        header.style.backdropFilter = 'blur(20px)';
    } else {
        header.style.backgroundColor = 'rgba(0, 0, 0, 0.95)';
        header.style.backdropFilter = 'blur(10px)';
    }
});

// Mobile menu toggle
document.addEventListener('DOMContentLoaded', function() {
    const navbarToggler = document.querySelector('.navbar-toggler');
    const navbarCollapse = document.querySelector('.navbar-collapse');
    
    if (navbarToggler && navbarCollapse) {
        navbarToggler.addEventListener('click', function() {
            navbarCollapse.classList.toggle('show');
        });
        
        // Close mobile menu when clicking on a link
        const navLinks = document.querySelectorAll('.navbar-nav .nav-link');
        navLinks.forEach(link => {
            link.addEventListener('click', function() {
                navbarCollapse.classList.remove('show');
            });
        });
    }
});

// Performance optimization: Throttle scroll events
function throttle(func, wait) {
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

// Apply throttling to scroll events
window.addEventListener('scroll', throttle(function() {
    // Scroll-based animations and effects
}, 16)); // ~60fps
