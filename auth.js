// ============================================
// AUTHENTICATION JAVASCRIPT
// Handles login and signup form validation
// ============================================

// Wait for DOM to be fully loaded
document.addEventListener('DOMContentLoaded', function() {
    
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

// Add CSS for shake animation if needed
const style = document.createElement('style');
style.textContent = `
    @keyframes shake {
        0%, 100% { transform: translateX(0); }
        10%, 30%, 50%, 70%, 90% { transform: translateX(-10px); }
        20%, 40%, 60%, 80% { transform: translateX(10px); }
    }
`;
document.head.appendChild(style);