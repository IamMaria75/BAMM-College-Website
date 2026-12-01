// DOM Elements
const hamburger = document.getElementById('hamburger');
const navMenu = document.getElementById('nav-menu');
const loginTabBtns = document.querySelectorAll('.login-tab-btn');
const loginContents = document.querySelectorAll('.login-content');
const togglePasswordBtns = document.querySelectorAll('.toggle-password');
const loginForms = document.querySelectorAll('form');

// Toggle Mobile Menu
function toggleMenu() {
    navMenu.classList.toggle('active');
    hamburger.classList.toggle('active');
}

// Login Tab Switching Function
function switchLoginTab(e) {
    // Remove active class from all buttons
    loginTabBtns.forEach(btn => btn.classList.remove('active'));
    
    // Add active class to clicked button
    e.target.classList.add('active');
    
    // Hide all tab contents
    loginContents.forEach(content => content.classList.remove('active'));
    
    // Show the selected tab content
    const tabId = e.target.getAttribute('data-tab');
    document.getElementById(tabId).classList.add('active');
}

// Toggle Password Visibility
function togglePassword(e) {
    const button = e.target.closest('.toggle-password');
    const icon = button.querySelector('i');
    const inputId = button.id === 'toggle-student-password' ? 'student-password' : 'staff-password';
    const passwordInput = document.getElementById(inputId);
    
    if (passwordInput.type === 'password') {
        passwordInput.type = 'text';
        icon.classList.remove('fa-eye');
        icon.classList.add('fa-eye-slash');
    } else {
        passwordInput.type = 'password';
        icon.classList.remove('fa-eye-slash');
        icon.classList.add('fa-eye');
    }
}

// Form Submission
function handleFormSubmit(e) {
    e.preventDefault();
    
    // Basic form validation
    let isValid = true;
    const requiredFields = e.target.querySelectorAll('[required]');
    
    requiredFields.forEach(field => {
        if (!field.value.trim()) {
            isValid = false;
            field.style.borderColor = '#e74c3c';
        } else {
            field.style.borderColor = '#ddd';
        }
    });
    
    if (isValid) {
        // In a real application, you would send the form data to a server here
        alert('Login successful!');
        e.target.reset();
    }
}

// Event Listeners
hamburger.addEventListener('click', toggleMenu);

// Close mobile menu when clicking on a nav link
document.querySelectorAll('.nav-link').forEach(link => {
    link.addEventListener('click', () => {
        navMenu.classList.remove('active');
        hamburger.classList.remove('active');
    });
});

// Login tab button event listeners
loginTabBtns.forEach(btn => {
    btn.addEventListener('click', switchLoginTab);
});

// Toggle password event listeners
togglePasswordBtns.forEach(btn => {
    btn.addEventListener('click', togglePassword);
});

// Form submission listeners
loginForms.forEach(form => {
    form.addEventListener('submit', handleFormSubmit);
});

// Sticky navbar on scroll
window.addEventListener('scroll', function() {
    const navbar = document.querySelector('.navbar');
    if (window.scrollY > 50) {
        navbar.style.boxShadow = '0 2px 10px rgba(0, 0, 0, 0.1)';
        navbar.style.background = 'rgba(255, 255, 255, 0.95)';
    } else {
        navbar.style.boxShadow = '0 4px 6px rgba(0, 0, 0, 0.1)';
        navbar.style.background = 'white';
    }
});

// Initialize when DOM is loaded
document.addEventListener('DOMContentLoaded', function() {
    // Set current year in footer
    const yearElement = document.querySelector('.footer-bottom p');
    if (yearElement) {
        const currentYear = new Date().getFullYear();
        yearElement.innerHTML = yearElement.innerHTML.replace('2023', currentYear);
    }
});

