// DOM Elements
const hamburger = document.getElementById('hamburger');
const navMenu = document.getElementById('nav-menu');
const eligibilityTabBtns = document.querySelectorAll('.eligibility-tab-btn');
const eligibilityContents = document.querySelectorAll('.eligibility-content');
const feeTabBtns = document.querySelectorAll('.fee-tab-btn');
const feeContents = document.querySelectorAll('.fee-content');
const admissionForm = document.getElementById('admission-form');

// Toggle Mobile Menu
function toggleMenu() {
    navMenu.classList.toggle('active');
    hamburger.classList.toggle('active');
}

// Eligibility Tab Switching Function
function switchEligibilityTab(e) {
    // Remove active class from all buttons
    eligibilityTabBtns.forEach(btn => btn.classList.remove('active'));
    
    // Add active class to clicked button
    e.target.classList.add('active');
    
    // Hide all tab contents
    eligibilityContents.forEach(content => content.classList.remove('active'));
    
    // Show the selected tab content
    const tabId = e.target.getAttribute('data-tab');
    document.getElementById(tabId).classList.add('active');
}

// Fee Tab Switching Function
function switchFeeTab(e) {
    // Remove active class from all buttons
    feeTabBtns.forEach(btn => btn.classList.remove('active'));
    
    // Add active class to clicked button
    e.target.classList.add('active');
    
    // Hide all tab contents
    feeContents.forEach(content => content.classList.remove('active'));
    
    // Show the selected tab content
    const tabId = e.target.getAttribute('data-tab');
    document.getElementById(tabId).classList.add('active');
}

// Form Submission
function handleFormSubmit(e) {
    e.preventDefault();
    
    // Basic form validation
    let isValid = true;
    const requiredFields = admissionForm.querySelectorAll('[required]');
    
    requiredFields.forEach(field => {
        if (!field.value.trim()) {
            isValid = false;
            field.style.borderColor = '#e74c3c';
        } else {
            field.style.borderColor = '#ddd';
        }
    });
    
    // Validate email format
    const emailField = document.getElementById('email');
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (emailField.value && !emailRegex.test(emailField.value)) {
        isValid = false;
        emailField.style.borderColor = '#e74c3c';
        alert('Please enter a valid email address');
    }
    
    // Validate percentage
    const percentageField = document.getElementById('percentage');
    if (percentageField.value && (percentageField.value < 0 || percentageField.value > 100)) {
        isValid = false;
        percentageField.style.borderColor = '#e74c3c';
        alert('Percentage must be between 0 and 100');
    }
    
    // Validate year
    const yearField = document.getElementById('year');
    const currentYear = new Date().getFullYear();
    if (yearField.value && (yearField.value < 1990 || yearField.value > currentYear)) {
        isValid = false;
        yearField.style.borderColor = '#e74c3c';
        alert(`Year of passing must be between 1990 and ${currentYear}`);
    }
    
    if (isValid) {
        // In a real application, you would send the form data to a server here
        alert('Your application has been submitted successfully! We will contact you shortly.');
        admissionForm.reset();
        
        // Scroll to top of form
        window.scrollTo({
            top: admissionForm.offsetTop - 100,
            behavior: 'smooth'
        });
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

// Eligibility tab button event listeners
eligibilityTabBtns.forEach(btn => {
    btn.addEventListener('click', switchEligibilityTab);
});

// Fee tab button event listeners
feeTabBtns.forEach(btn => {
    btn.addEventListener('click', switchFeeTab);
});

// Form submission listener
admissionForm.addEventListener('submit', handleFormSubmit);

// Smooth scrolling for anchor links
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        e.preventDefault();
        
        const targetId = this.getAttribute('href');
        if (targetId === '#') return;
        
        const targetElement = document.querySelector(targetId);
        if (targetElement) {
            window.scrollTo({
                top: targetElement.offsetTop - 100,
                behavior: 'smooth'
            });
        }
    });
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
    
    // Set max attribute for year field to current year
    const yearField = document.getElementById('year');
    if (yearField) {
        yearField.max = new Date().getFullYear();
    }
});

//Pagination
const steps = document.querySelectorAll(".step");
  const pageBtns = document.querySelectorAll(".page-btn");
  const prevBtn = document.getElementById("prev");
  const nextBtn = document.getElementById("next");

  let currentStep = 1;

  function showStep(step) {
    steps.forEach((s, i) => {
      s.classList.remove("active");
      if (i === step - 1) s.classList.add("active");
    });

    pageBtns.forEach((btn) => {
      btn.classList.remove("active");
      if (parseInt(btn.dataset.step) === step) btn.classList.add("active");
    });

    currentStep = step;
  }

  pageBtns.forEach((btn) => {
    btn.addEventListener("click", (e) => {
      e.preventDefault();
      showStep(parseInt(btn.dataset.step));
    });
  });

  prevBtn.addEventListener("click", (e) => {
    e.preventDefault();
    if (currentStep > 1) showStep(currentStep - 1);
  });

  nextBtn.addEventListener("click", (e) => {
    e.preventDefault();
    if (currentStep < steps.length) showStep(currentStep + 1);
  });

  // Show first step on load
  showStep(1);