// ============================================
// MAIN JAVASCRIPT - NAVIGATION, AUTHENTICATION & INTERACTIONS
// ============================================

document.addEventListener('DOMContentLoaded', function() {
    
    // ============================================
    // AUTHENTICATION FORMS
    // ============================================
    
    // Check which form is present on the page
    const loginForm = document.getElementById('loginForm');
    const signupForm = document.getElementById('signupForm');
    
    // If login form exists, set up login validation
    if (loginForm) {
        setupLoginForm();
    }
    
    // If signup form exists, set up signup validation
    if (signupForm) {
        setupSignupForm();
    }
    
    // ============================================
    // MOBILE MENU TOGGLE
    // ============================================
    
    const mobileMenuBtn = document.querySelector('.mobile-menu-btn');
    const navLinks = document.querySelector('.nav-links');
    
    if (mobileMenuBtn && navLinks) {
        mobileMenuBtn.addEventListener('click', function(e) {
            e.stopPropagation();
            // Toggle active class on nav links
            navLinks.classList.toggle('active');
            
            // Animate hamburger menu
            this.classList.toggle('active');
        });
        
        // Close menu when clicking outside
        document.addEventListener('click', function(e) {
            if (navLinks && mobileMenuBtn) {
                if (!mobileMenuBtn.contains(e.target) && !navLinks.contains(e.target)) {
                    navLinks.classList.remove('active');
                    mobileMenuBtn.classList.remove('active');
                }
            }
        });
        
        // Close menu when clicking on a link
        const navLinksItems = navLinks.querySelectorAll('a');
        navLinksItems.forEach(link => {
            link.addEventListener('click', function() {
                navLinks.classList.remove('active');
                mobileMenuBtn.classList.remove('active');
            });
        });
    }
    
    // ============================================
    // DASHBOARD SIDEBAR TOGGLE (for dashboard page)
    // ============================================
    
    const sidebarToggle = document.querySelector('.mobile-sidebar-toggle');
    const appSidebar = document.querySelector('.app-sidebar');
    const modalOverlay = document.createElement('div');
    modalOverlay.className = 'sidebar-overlay';
    
    if (sidebarToggle && appSidebar) {
        sidebarToggle.addEventListener('click', function() {
            appSidebar.classList.toggle('active');
            this.classList.toggle('active');
            
            // Add overlay when sidebar is open on mobile
            if (appSidebar.classList.contains('active')) {
                document.body.appendChild(modalOverlay);
                document.body.style.overflow = 'hidden';
            } else {
                if (document.body.contains(modalOverlay)) {
                    document.body.removeChild(modalOverlay);
                }
                document.body.style.overflow = '';
            }
        });
        
        // Close sidebar when clicking overlay
        modalOverlay.addEventListener('click', function() {
            appSidebar.classList.remove('active');
            sidebarToggle.classList.remove('active');
            if (document.body.contains(modalOverlay)) {
                document.body.removeChild(modalOverlay);
            }
            document.body.style.overflow = '';
        });
        
        // Close sidebar when clicking on a nav item on mobile
        const navItems = appSidebar.querySelectorAll('.nav-item');
        navItems.forEach(item => {
            item.addEventListener('click', function() {
                if (window.innerWidth <= 768) {
                    appSidebar.classList.remove('active');
                    sidebarToggle.classList.remove('active');
                    if (document.body.contains(modalOverlay)) {
                        document.body.removeChild(modalOverlay);
                    }
                    document.body.style.overflow = '';
                }
            });
        });
    }
    
    // ============================================
    // SMOOTH SCROLL FOR ANCHOR LINKS
    // ============================================
    
    const anchorLinks = document.querySelectorAll('a[href^="#"]');
    anchorLinks.forEach(link => {
        link.addEventListener('click', function(e) {
            const href = this.getAttribute('href');
            if (href !== '#' && href !== '#!') {
                const target = document.querySelector(href);
                if (target) {
                    e.preventDefault();
                    target.scrollIntoView({
                        behavior: 'smooth',
                        block: 'start'
                    });
                }
            }
        });
    });
    
    // ============================================
    // ACTIVE NAV LINK ON SCROLL
    // ============================================
    
    const sections = document.querySelectorAll('section[id]');
    const navLinksArray = document.querySelectorAll('.nav-links a');
    
    function highlightNavOnScroll() {
        const scrollY = window.pageYOffset;
        
        sections.forEach(section => {
            const sectionHeight = section.offsetHeight;
            const sectionTop = section.offsetTop - 100;
            const sectionId = section.getAttribute('id');
            
            if (scrollY > sectionTop && scrollY <= sectionTop + sectionHeight) {
                navLinksArray.forEach(link => {
                    link.classList.remove('active');
                    if (link.getAttribute('href') === `#${sectionId}`) {
                        link.classList.add('active');
                    }
                });
            }
        });
    }
    
    if (sections.length > 0) {
        window.addEventListener('scroll', highlightNavOnScroll);
    }
    
    // ============================================
    // COUNTER ANIMATION
    // ============================================
    
    const counterDisplay = document.querySelector('.counter-display');
    if (counterDisplay) {
        let count = 0;
        const target = 10000;
        const increment = target / 100;
        
        function updateCounter() {
            count += increment;
            if (count < target) {
                counterDisplay.textContent = '$' + Math.floor(count).toLocaleString();
                setTimeout(updateCounter, 20);
            } else {
                counterDisplay.textContent = '$' + target.toLocaleString();
            }
        }
        
        // Start counter when in viewport
        const observer = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    updateCounter();
                    observer.unobserve(entry.target);
                }
            });
        });
        
        observer.observe(counterDisplay);
    }
    
    // ============================================
    // FADE IN ANIMATIONS ON SCROLL
    // ============================================
    
    const fadeElements = document.querySelectorAll('.feature-card, .mission-card, .team-card, .pricing-card');
    
    const fadeObserver = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.style.opacity = '1';
                entry.target.style.transform = 'translateY(0)';
            }
        });
    }, {
        threshold: 0.1
    });
    
    fadeElements.forEach(element => {
        fadeObserver.observe(element);
    });
});

// ============================================
// LOGIN FORM SETUP AND VALIDATION
// ============================================

function setupLoginForm() {
    const form = document.getElementById('loginForm');
    const emailInput = document.getElementById('email');
    const passwordInput = document.getElementById('password');
    const emailError = document.getElementById('emailError');
    const passwordError = document.getElementById('passwordError');
    const successMessage = document.getElementById('successMessage');
    
    // Handle form submission
    form.addEventListener('submit', function(e) {
        e.preventDefault(); // Prevent default form submission
        
        // Clear previous error messages
        clearErrors();
        
        // Get form values
        const email = emailInput.value.trim();
        const password = passwordInput.value.trim();
        
        // Validate inputs
        let isValid = true;
        
        // Validate email
        if (email === '') {
            showError(emailError, 'Email is required');
            isValid = false;
        } else if (!isValidEmail(email)) {
            showError(emailError, 'Please enter a valid email address');
            isValid = false;
        }
        
        // Validate password
        if (password === '') {
            showError(passwordError, 'Password is required');
            isValid = false;
        }
        
        // If all validations pass, show success message and redirect
        if (isValid) {
            showSuccess();
        }
    });
    
    // Real-time validation on input blur
    emailInput.addEventListener('blur', function() {
        const email = emailInput.value.trim();
        if (email !== '' && !isValidEmail(email)) {
            showError(emailError, 'Please enter a valid email address');
        } else {
            emailError.textContent = '';
        }
    });
    
    passwordInput.addEventListener('blur', function() {
        const password = passwordInput.value.trim();
        if (password !== '' && password.length < 6) {
            showError(passwordError, 'Password should be at least 6 characters');
        } else {
            passwordError.textContent = '';
        }
    });
    
    // Helper function to clear all errors
    function clearErrors() {
        emailError.textContent = '';
        passwordError.textContent = '';
        successMessage.classList.remove('show');
    }
    
    // Helper function to show error message
    function showError(element, message) {
        element.textContent = message;
    }
    
    // Helper function to show success message and redirect
    function showSuccess() {
        successMessage.classList.add('show');
        
        // Redirect to dashboard after 1.5 seconds
        setTimeout(function() {
            console.log('Login successful! Redirecting to dashboard...');
            window.location.href = 'dashboard.html';
        }, 1500);
    }
}

// ============================================
// SIGNUP FORM SETUP AND VALIDATION
// ============================================

function setupSignupForm() {
    const form = document.getElementById('signupForm');
    const nameInput = document.getElementById('fullName');
    const emailInput = document.getElementById('signupEmail');
    const passwordInput = document.getElementById('signupPassword');
    const confirmPasswordInput = document.getElementById('confirmPassword');
    const termsCheckbox = document.getElementById('terms');
    
    const nameError = document.getElementById('nameError');
    const emailError = document.getElementById('signupEmailError');
    const passwordError = document.getElementById('signupPasswordError');
    const confirmPasswordError = document.getElementById('confirmPasswordError');
    const termsError = document.getElementById('termsError');
    const successMessage = document.getElementById('signupSuccessMessage');
    
    // Handle form submission
    form.addEventListener('submit', function(e) {
        e.preventDefault(); // Prevent default form submission
        
        // Clear previous error messages
        clearErrors();
        
        // Get form values
        const name = nameInput.value.trim();
        const email = emailInput.value.trim();
        const password = passwordInput.value.trim();
        const confirmPassword = confirmPasswordInput.value.trim();
        const termsAccepted = termsCheckbox.checked;
        
        // Validate inputs
        let isValid = true;
        
        // Validate name
        if (name === '') {
            showError(nameError, 'Full name is required');
            isValid = false;
        } else if (name.length < 2) {
            showError(nameError, 'Name should be at least 2 characters');
            isValid = false;
        }
        
        // Validate email
        if (email === '') {
            showError(emailError, 'Email is required');
            isValid = false;
        } else if (!isValidEmail(email)) {
            showError(emailError, 'Please enter a valid email address');
            isValid = false;
        }
        
        // Validate password
        if (password === '') {
            showError(passwordError, 'Password is required');
            isValid = false;
        } else if (password.length < 8) {
            showError(passwordError, 'Password must be at least 8 characters');
            isValid = false;
        }
        
        // Validate confirm password
        if (confirmPassword === '') {
            showError(confirmPasswordError, 'Please confirm your password');
            isValid = false;
        } else if (password !== confirmPassword) {
            showError(confirmPasswordError, 'Passwords do not match');
            isValid = false;
        }
        
        // Validate terms checkbox
        if (!termsAccepted) {
            showError(termsError, 'You must accept the terms and conditions');
            isValid = false;
        }
        
        // If all validations pass, show success message and redirect
        if (isValid) {
            showSuccess();
        }
    });
    
    // Real-time validation on input blur
    nameInput.addEventListener('blur', function() {
        const name = nameInput.value.trim();
        if (name !== '' && name.length < 2) {
            showError(nameError, 'Name should be at least 2 characters');
        } else {
            nameError.textContent = '';
        }
    });
    
    emailInput.addEventListener('blur', function() {
        const email = emailInput.value.trim();
        if (email !== '' && !isValidEmail(email)) {
            showError(emailError, 'Please enter a valid email address');
        } else {
            emailError.textContent = '';
        }
    });
    
    passwordInput.addEventListener('blur', function() {
        const password = passwordInput.value.trim();
        if (password !== '' && password.length < 8) {
            showError(passwordError, 'Password must be at least 8 characters');
        } else {
            passwordError.textContent = '';
        }
    });
    
    confirmPasswordInput.addEventListener('blur', function() {
        const password = passwordInput.value.trim();
        const confirmPassword = confirmPasswordInput.value.trim();
        if (confirmPassword !== '' && password !== confirmPassword) {
            showError(confirmPasswordError, 'Passwords do not match');
        } else {
            confirmPasswordError.textContent = '';
        }
    });
    
    // Helper function to clear all errors
    function clearErrors() {
        nameError.textContent = '';
        emailError.textContent = '';
        passwordError.textContent = '';
        confirmPasswordError.textContent = '';
        termsError.textContent = '';
        successMessage.classList.remove('show');
    }
    
    // Helper function to show error message
    function showError(element, message) {
        element.textContent = message;
    }
    
    // Helper function to show success message and redirect
    function showSuccess() {
        successMessage.classList.add('show');
        
        // Redirect to dashboard after 1.5 seconds
        setTimeout(function() {
            console.log('Signup successful! Redirecting to dashboard...');
            window.location.href = 'dashboard.html';
        }, 1500);
    }
}

// ============================================
// UTILITY FUNCTIONS
// ============================================

/**
 * Validates email format using regex
 * @param {string} email - Email address to validate
 * @returns {boolean} - True if email is valid, false otherwise
 */
function isValidEmail(email) {
    // Simple email validation regex
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return emailRegex.test(email);
}

/**
 * Add shake animation to form on error
 * @param {HTMLElement} form - Form element to shake
 */
function shakeForm(form) {
    form.style.animation = 'shake 0.5s';
    setTimeout(() => {
        form.style.animation = '';
    }, 500);
}

// Debounce function for performance
function debounce(func, wait = 20, immediate = true) {
    let timeout;
    return function() {
        const context = this, args = arguments;
        const later = function() {
            timeout = null;
            if (!immediate) func.apply(context, args);
        };
        const callNow = immediate && !timeout;
        clearTimeout(timeout);
        timeout = setTimeout(later, wait);
        if (callNow) func.apply(context, args);
    };
}

// Add CSS for shake animation
const style = document.createElement('style');
style.textContent = `
    @keyframes shake {
        0%, 100% { transform: translateX(0); }
        10%, 30%, 50%, 70%, 90% { transform: translateX(-10px); }
        20%, 40%, 60%, 80% { transform: translateX(10px); }
    }
`;
document.head.appendChild(style);