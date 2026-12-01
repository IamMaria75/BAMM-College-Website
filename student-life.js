// student-life.js

// DOM Elements
const hamburger = document.getElementById('hamburger');
const navMenu = document.getElementById('nav-menu');
const slTabBtns = document.querySelectorAll('.sl-tab-btn');
const slTabContents = document.querySelectorAll('.sl-tab-content');
const filterBtns = document.querySelectorAll('.filter-btn');
const achievementCards = document.querySelectorAll('.achievement-card');
const registerEventBtn = document.querySelector('.register-event-btn');

// Toggle Mobile Menu
function toggleMenu() {
    navMenu.classList.toggle('active');
    hamburger.classList.toggle('active');
}

// Student Life Tab Switching Function
function switchSLTab(e) {
    // Remove active class from all buttons
    slTabBtns.forEach(btn => btn.classList.remove('active'));
    
    // Add active class to clicked button
    e.target.classList.add('active');
    
    // Hide all tab contents
    slTabContents.forEach(content => content.classList.remove('active'));
    
    // Show the selected tab content
    const tabId = e.target.getAttribute('data-tab');
    document.getElementById(tabId).classList.add('active');
}

// Filter Achievements
function filterAchievements(e) {
    // Remove active class from all filter buttons
    filterBtns.forEach(btn => btn.classList.remove('active'));
    
    // Add active class to clicked button
    e.target.classList.add('active');
    
    const filter = e.target.getAttribute('data-filter');
    
    achievementCards.forEach(card => {
        if (filter === 'all') {
            card.style.display = 'block';
        } else {
            if (card.getAttribute('data-category') === filter) {
                card.style.display = 'block';
            } else {
                card.style.display = 'none';
            }
        }
    });
}

// Register for Event
function registerForEvent() {
    alert('You will be redirected to the event registration page. Please login to continue.');
    // In a real application, this would redirect to a registration page
    // window.location.href = 'event-registration.html';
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

// Student Life tab button event listeners
slTabBtns.forEach(btn => {
    btn.addEventListener('click', switchSLTab);
});

// Filter button event listeners
filterBtns.forEach(btn => {
    btn.addEventListener('click', filterAchievements);
});

// Register event button listener
if (registerEventBtn) {
    registerEventBtn.addEventListener('click', registerForEvent);
}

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
});