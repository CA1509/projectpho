// DOM Content Loaded
document.addEventListener('DOMContentLoaded', function() {
    // Initialize all functionality
    initLazyLoading();
    initMenuInteractions();
    initBookingForm();
    initVideoInteractions();
    initNavigation();
});

// Lazy Loading for Images
function initLazyLoading() {
    const images = document.querySelectorAll('img[loading="lazy"]');
    
    if ('IntersectionObserver' in window) {
        const imageObserver = new IntersectionObserver((entries, observer) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    const img = entry.target;
                    img.classList.add('loaded');
                    observer.unobserve(img);
                }
            });
        });
        
        images.forEach(img => imageObserver.observe(img));
    } else {
        // Fallback for browsers without IntersectionObserver
        images.forEach(img => img.classList.add('loaded'));
    }
}

// Navigation Functionality
function initNavigation() {
    const nav = document.querySelector('.floating-nav');
    const navLinks = document.querySelectorAll('.nav-link');
    
    // Mobile navigation toggle (hamburger menu)
    if (window.innerWidth <= 1023) {
        createMobileMenu();
    }
    
    // Update navigation on scroll
    window.addEventListener('scroll', function() {
        const scrollY = window.scrollY;
        
        if (scrollY > 100) {
            nav.style.boxShadow = '0 4px 20px rgba(0,0,0,0.1)';
        } else {
            nav.style.boxShadow = '0 8px 24px rgba(0,0,0,0.15)';
        }
    });
}

// Create Mobile Menu
function createMobileMenu() {
    const nav = document.querySelector('.floating-nav');
    const navContainer = document.querySelector('.nav-container');
    
    // Create hamburger button
    const hamburger = document.createElement('button');
    hamburger.className = 'hamburger';
    hamburger.innerHTML = `
        <span></span>
        <span></span>
        <span></span>
    `;
    hamburger.setAttribute('aria-label', 'Toggle navigation menu');
    
    // Create mobile menu
    const mobileMenu = document.createElement('div');
    mobileMenu.className = 'mobile-menu';
    mobileMenu.innerHTML = `
        <div class="mobile-menu-content">
            <a href="#home" class="mobile-nav-link">Home</a>
            <a href="#about" class="mobile-nav-link">About</a>
            <a href="#menu" class="mobile-nav-link">Menu</a>
            <a href="#ordering" class="mobile-nav-link">Ordering</a>
            <a href="#contact" class="mobile-nav-link">Contact Us</a>
            <button class="mobile-cta-button">Reserve a Table</button>
        </div>
    `;
    
    // Add styles for mobile menu
    const style = document.createElement('style');
    style.textContent = `
        .hamburger {
            display: flex;
            flex-direction: column;
            justify-content: space-around;
            width: 30px;
            height: 30px;
            background: none;
            border: none;
            cursor: pointer;
            padding: 0;
        }
        
        .hamburger span {
            width: 100%;
            height: 3px;
            background: #1A1A1A;
            transition: all 0.3s ease;
        }
        
        .hamburger.active span:nth-child(1) {
            transform: rotate(45deg) translate(5px, 5px);
        }
        
        .hamburger.active span:nth-child(2) {
            opacity: 0;
        }
        
        .hamburger.active span:nth-child(3) {
            transform: rotate(-45deg) translate(7px, -6px);
        }
        
        .mobile-menu {
            position: fixed;
            top: 0;
            left: 0;
            right: 0;
            bottom: 0;
            background: rgba(0, 0, 0, 0.5);
            z-index: 9999;
            display: none;
        }
        
        .mobile-menu.active {
            display: flex;
        }
        
        .mobile-menu-content {
            position: absolute;
            top: 0;
            right: 0;
            width: 280px;
            height: 100vh;
            background: white;
            padding: 80px 32px 32px;
            display: flex;
            flex-direction: column;
            gap: 20px;
        }
        
        .mobile-nav-link {
            font-family: 'Special Gothic', Arial, sans-serif;
            font-weight: bold;
            font-size: 16px;
            text-transform: uppercase;
            color: #1A1A1A;
            text-decoration: none;
            padding: 12px 0;
            border-bottom: 1px solid #E5E5E5;
            transition: color 0.3s ease;
        }
        
        .mobile-nav-link:hover {
            color: #DAA520;
        }
        
        .mobile-cta-button {
            background: #F59E0B;
            color: white;
            border: none;
            padding: 12px 24px;
            border-radius: 6px;
            font-family: 'Special Gothic', Arial, sans-serif;
            font-weight: bold;
            text-transform: uppercase;
            cursor: pointer;
            margin-top: 20px;
        }
        
        @media (min-width: 1024px) {
            .hamburger {
                display: none;
            }
        }
    `;
    document.head.appendChild(style);
    
    // Replace nav links with hamburger on mobile
    const navLinks = document.querySelector('.nav-links');
    if (navLinks) {
        navLinks.style.display = 'none';
    }
    
    navContainer.appendChild(hamburger);
    document.body.appendChild(mobileMenu);
    
    // Toggle mobile menu
    hamburger.addEventListener('click', function() {
        this.classList.toggle('active');
        mobileMenu.classList.toggle('active');
        document.body.style.overflow = mobileMenu.classList.contains('active') ? 'hidden' : '';
    });
    
    // Close menu when clicking outside
    mobileMenu.addEventListener('click', function(e) {
        if (e.target === mobileMenu) {
            hamburger.classList.remove('active');
            mobileMenu.classList.remove('active');
            document.body.style.overflow = '';
        }
    });
    
    // Close menu when clicking nav links
    const mobileNavLinks = mobileMenu.querySelectorAll('.mobile-nav-link');
    mobileNavLinks.forEach(link => {
        link.addEventListener('click', function() {
            hamburger.classList.remove('active');
            mobileMenu.classList.remove('active');
            document.body.style.overflow = '';
        });
    });
}

// Menu Interactions
function initMenuInteractions() {
    const categoryBtns = document.querySelectorAll('.category-btn');
    const foodCards = document.querySelectorAll('.food-card');
    const orderBtns = document.querySelectorAll('.order-btn');
    const detailBtns = document.querySelectorAll('.detail-btn');
    
    // Category button interactions
    categoryBtns.forEach(btn => {
        btn.addEventListener('click', function() {
            categoryBtns.forEach(b => b.classList.remove('active'));
            this.classList.add('active');
        });
    });
    
    // Food card hover effects
    foodCards.forEach(card => {
        card.addEventListener('mouseenter', function() {
            this.style.transform = 'translateY(-4px)';
            this.style.boxShadow = '0 8px 25px rgba(0,0,0,0.15)';
        });
        
        card.addEventListener('mouseleave', function() {
            this.style.transform = 'translateY(0)';
            this.style.boxShadow = '0 2px 10px rgba(0,0,0,0.06)';
        });
    });
    
    // Order button interactions
    orderBtns.forEach(btn => {
        btn.addEventListener('click', function(e) {
            e.preventDefault();
            const checkbox = this.querySelector('.checkbox-icon');
            checkbox.style.background = '#004B3C';
            checkbox.innerHTML = '✓';
            checkbox.style.color = 'white';
            
            // Show success message
            showNotification('Item added to order!', 'success');
        });
    });
    
    // Detail button interactions
    detailBtns.forEach(btn => {
        btn.addEventListener('click', function(e) {
            e.preventDefault();
            showNotification('Detail view coming soon!', 'info');
        });
    });
}

// Booking Form Functionality
function initBookingForm() {
    const form = document.getElementById('bookingForm');
    const submitBtn = document.querySelector('.submit-btn');
    const requiredFields = form.querySelectorAll('[required]');
    
    // Form validation
    function validateForm() {
        let isValid = true;
        
        requiredFields.forEach(field => {
            const value = field.value.trim();
            const fieldName = field.getAttribute('name');
            
            // Remove existing error styling
            field.style.borderColor = '#E5E5E5';
            const existingError = field.parentNode.querySelector('.error-message');
            if (existingError) {
                existingError.remove();
            }
            
            // Validate based on field type
            if (!value) {
                showFieldError(field, `${getFieldLabel(fieldName)} is required`);
                isValid = false;
            } else if (fieldName === 'phone' && !isValidPhone(value)) {
                showFieldError(field, 'Please enter a valid phone number');
                isValid = false;
            } else if (fieldName === 'email' && value && !isValidEmail(value)) {
                showFieldError(field, 'Please enter a valid email address');
                isValid = false;
            }
        });
        
        return isValid;
    }
    
    function showFieldError(field, message) {
        field.style.borderColor = '#8B0000';
        const errorDiv = document.createElement('div');
        errorDiv.className = 'error-message';
        errorDiv.style.color = '#8B0000';
        errorDiv.style.fontSize = '12px';
        errorDiv.style.marginTop = '4px';
        errorDiv.textContent = message;
        field.parentNode.appendChild(errorDiv);
    }
    
    function getFieldLabel(fieldName) {
        const labels = {
            'fullName': 'Full Name',
            'phone': 'Mobile Phone',
            'email': 'Email',
            'dob': 'Date of Birth',
            'gender': 'Gender',
            'area': 'Area',
            'date': 'Reservation Date',
            'timeHour': 'Time Hour',
            'timeMinute': 'Time Minute',
            'partySize': 'Party Size'
        };
        return labels[fieldName] || fieldName;
    }
    
    function isValidPhone(phone) {
        const phoneRegex = /^[\+]?[1-9][\d]{0,15}$/;
        return phoneRegex.test(phone.replace(/\s/g, ''));
    }
    
    function isValidEmail(email) {
        const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        return emailRegex.test(email);
    }
    
    // Real-time validation
    requiredFields.forEach(field => {
        field.addEventListener('blur', function() {
            const value = this.value.trim();
            if (!value) {
                showFieldError(this, `${getFieldLabel(this.name)} is required`);
            } else {
                this.style.borderColor = '#E5E5E5';
                const existingError = this.parentNode.querySelector('.error-message');
                if (existingError) {
                    existingError.remove();
                }
            }
        });
    });
    
    // Form submission
    form.addEventListener('submit', function(e) {
        e.preventDefault();
        
        if (validateForm()) {
            // Show loading state
            submitBtn.textContent = 'RESERVING...';
            submitBtn.disabled = true;
            
            // Simulate API call
            setTimeout(() => {
                showBookingSuccess();
                form.reset();
                submitBtn.textContent = 'RESERVE';
                submitBtn.disabled = false;
            }, 2000);
        }
    });
}

function showBookingSuccess() {
    const form = document.getElementById('bookingForm');
    const successDiv = document.createElement('div');
    successDiv.className = 'booking-success';
    successDiv.innerHTML = `
        <div style="background: #D4EDDA; color: #155724; padding: 16px; border-radius: 8px; margin-bottom: 24px; text-align: center;">
            <strong>Thanks! Your table is reserved.</strong><br>
            <small>We'll send you a confirmation email shortly.</small>
        </div>
    `;
    form.insertBefore(successDiv, form.firstChild);
    
    // Remove success message after 5 seconds
    setTimeout(() => {
        successDiv.remove();
    }, 5000);
}

// Video Interactions
function initVideoInteractions() {
    const videoContainers = document.querySelectorAll('.video-container');
    
    videoContainers.forEach(container => {
        container.addEventListener('mouseenter', function() {
            this.style.transform = 'scale(1.01)';
            this.style.boxShadow = '0 12px 30px rgba(0,0,0,0.12)';
        });
        
        container.addEventListener('mouseleave', function() {
            this.style.transform = 'scale(1)';
            this.style.boxShadow = '0 8px 24px rgba(0,0,0,0.10)';
        });
    });
}

// Notification System
function showNotification(message, type = 'info') {
    const notification = document.createElement('div');
    notification.className = `notification notification-${type}`;
    notification.textContent = message;
    
    // Style the notification
    Object.assign(notification.style, {
        position: 'fixed',
        top: '20px',
        right: '20px',
        padding: '12px 20px',
        borderRadius: '6px',
        color: 'white',
        fontWeight: 'bold',
        zIndex: '10000',
        transform: 'translateX(100%)',
        transition: 'transform 0.3s ease',
        maxWidth: '300px'
    });
    
    // Set background color based on type
    const colors = {
        'success': '#28a745',
        'error': '#dc3545',
        'info': '#17a2b8',
        'warning': '#ffc107'
    };
    notification.style.backgroundColor = colors[type] || colors.info;
    
    document.body.appendChild(notification);
    
    // Animate in
    setTimeout(() => {
        notification.style.transform = 'translateX(0)';
    }, 100);
    
    // Remove after 3 seconds
    setTimeout(() => {
        notification.style.transform = 'translateX(100%)';
        setTimeout(() => {
            if (notification.parentNode) {
                notification.parentNode.removeChild(notification);
            }
        }, 300);
    }, 3000);
}

// Utility Functions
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

// Handle window resize
window.addEventListener('resize', debounce(function() {
    // Reinitialize mobile menu if needed
    if (window.innerWidth <= 1023 && !document.querySelector('.hamburger')) {
        createMobileMenu();
    } else if (window.innerWidth > 1023) {
        const hamburger = document.querySelector('.hamburger');
        const mobileMenu = document.querySelector('.mobile-menu');
        if (hamburger) hamburger.remove();
        if (mobileMenu) mobileMenu.remove();
        
        // Restore desktop nav
        const navLinks = document.querySelector('.nav-links');
        if (navLinks) navLinks.style.display = 'flex';
    }
}, 250));

// Smooth scrolling for anchor links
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
