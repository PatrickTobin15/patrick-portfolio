/**
 * Patrick's Portfolio - Main JavaScript
 * Interactive features including:
 * - Animated skill bars on scroll
 * - Mobile navigation toggle
 * - Smooth scrolling
 * - Scroll-based animations
 */

// ============================================
// Mobile Navigation Toggle
// ============================================

/**
 * Toggle mobile navigation menu
 * Demonstrates DOM manipulation and event handling
 */
const hamburger = document.querySelector('.hamburger');
const navMenu = document.querySelector('.nav-menu');
const navLinks = document.querySelectorAll('.nav-link');

// Toggle menu when hamburger is clicked
hamburger.addEventListener('click', () => {
    navMenu.classList.toggle('active');
    
    // Animate hamburger icon
    hamburger.classList.toggle('active');
});

// Close menu when a navigation link is clicked
navLinks.forEach(link => {
    link.addEventListener('click', () => {
        navMenu.classList.remove('active');
        hamburger.classList.remove('active');
    });
});

// ============================================
// Animated Skill Bars (Interactive Element)
// ============================================

/**
 * Animate skill bars when they come into view
 * This is the main interactive JavaScript feature for the portfolio
 * Uses Intersection Observer API for performance
 */

// Track if skills have been animated
let skillsAnimated = false;

/**
 * Animate a single skill bar
 * @param {HTMLElement} skillItem - The skill item container
 */
function animateSkillBar(skillItem) {
    const progressBar = skillItem.querySelector('.skill-progress');
    const targetWidth = progressBar.getAttribute('data-progress');
    
    // Add animation class to skill item
    skillItem.classList.add('animate');
    
    // Animate the progress bar width
    setTimeout(() => {
        progressBar.style.width = targetWidth + '%';
    }, 100);
}

/**
 * Initialize skill bar animations using Intersection Observer
 * Animates bars when the skills section comes into view
 */
function initSkillAnimations() {
    const skillsSection = document.querySelector('.skills');
    const skillItems = document.querySelectorAll('.skill-item');
    
    // Create intersection observer
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            // If skills section is visible and not yet animated
            if (entry.isIntersecting && !skillsAnimated) {
                skillsAnimated = true;
                
                // Animate each skill bar with staggered delay
                skillItems.forEach((item, index) => {
                    setTimeout(() => {
                        animateSkillBar(item);
                    }, index * 150); // 150ms delay between each bar
                });
            }
        });
    }, {
        threshold: 0.3 // Trigger when 30% of section is visible
    });
    
    // Observe the skills section
    if (skillsSection) {
        observer.observe(skillsSection);
    }
}

// ============================================
// Scroll-Based Navbar Background
// ============================================

/**
 * Add background to navbar on scroll
 * Improves visibility and user experience
 */
function handleNavbarScroll() {
    const navbar = document.querySelector('.navbar');
    
    if (window.scrollY > 50) {
        navbar.style.boxShadow = '0 4px 12px rgba(0, 0, 0, 0.1)';
    } else {
        navbar.style.boxShadow = '0 2px 8px rgba(0, 0, 0, 0.1)';
    }
}

// ============================================
// Smooth Scroll Enhancement
// ============================================

/**
 * Add smooth scrolling behavior to anchor links
 * Enhances navigation user experience
 */
function initSmoothScroll() {
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function (e) {
            e.preventDefault();
            
            const targetId = this.getAttribute('href');
            if (targetId === '#') return;
            
            const targetElement = document.querySelector(targetId);
            if (targetElement) {
                const navbarHeight = document.querySelector('.navbar').offsetHeight;
                const targetPosition = targetElement.offsetTop - navbarHeight - 20;
                
                window.scrollTo({
                    top: targetPosition,
                    behavior: 'smooth'
                });
            }
        });
    });
}

// ============================================
// Fade-In Animation on Scroll
// ============================================

/**
 * Add fade-in animation to project cards on scroll
 * Improves visual engagement
 */
function initScrollAnimations() {
    const projectCards = document.querySelectorAll('.project-card');
    
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.style.opacity = '1';
                entry.target.style.transform = 'translateY(0)';
            }
        });
    }, {
        threshold: 0.1
    });
    
    // Set initial state and observe each card
    projectCards.forEach(card => {
        card.style.opacity = '0';
        card.style.transform = 'translateY(30px)';
        card.style.transition = 'opacity 0.6s ease, transform 0.6s ease';
        observer.observe(card);
    });
}

// ============================================
// Dynamic Year in Footer
// ============================================

/**
 * Update copyright year dynamically
 */
function updateCopyrightYear() {
    const footer = document.querySelector('.footer p');
    if (footer) {
        const currentYear = new Date().getFullYear();
        footer.innerHTML = `&copy; ${currentYear} Patrick. All rights reserved.`;
    }
}

// ============================================
// Typing Effect for Hero Title (Optional Enhancement)
// ============================================

/**
 * Add typing effect to hero subtitle
 * Creates engaging entrance animation
 */
function initTypingEffect() {
    const subtitle = document.querySelector('.hero-subtitle');
    if (!subtitle) return;
    
    const text = subtitle.textContent;
    subtitle.textContent = '';
    subtitle.style.borderRight = '2px solid var(--secondary-color)';
    
    let index = 0;
    
    function type() {
        if (index < text.length) {
            subtitle.textContent += text.charAt(index);
            index++;
            setTimeout(type, 100); // 100ms between each character
        } else {
            // Remove cursor after typing is complete
            setTimeout(() => {
                subtitle.style.borderRight = 'none';
            }, 500);
        }
    }
    
    // Start typing after a short delay
    setTimeout(type, 500);
}

// ============================================
// Form Validation (if contact form is added)
// ============================================

/**
 * Validate contact form inputs
 * Example function for future form implementation
 */
function validateEmail(email) {
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return emailRegex.test(email);
}

// ============================================
// Keyboard Navigation Enhancement
// ============================================

/**
 * Add keyboard shortcuts for better accessibility
 */
function initKeyboardShortcuts() {
    document.addEventListener('keydown', (e) => {
        // Press 'H' to go to home
        if (e.key === 'h' || e.key === 'H') {
            if (!e.target.matches('input, textarea')) {
                document.querySelector('#home').scrollIntoView({ behavior: 'smooth' });
            }
        }
    });
}

// ============================================
// Initialize All Features
// ============================================

/**
 * Initialize all interactive features when DOM is loaded
 * This is the main entry point for all JavaScript functionality
 */
document.addEventListener('DOMContentLoaded', () => {
    console.log('Portfolio loaded successfully! ✨');
    
    // Initialize all interactive features
    initSkillAnimations();
    initSmoothScroll();
    initScrollAnimations();
    updateCopyrightYear();
    // initTypingEffect(); // Uncomment to enable typing effect
    initKeyboardShortcuts();
    
    // Add scroll event listener
    window.addEventListener('scroll', handleNavbarScroll);
    
    // Log feature initialization
    console.log('Interactive features initialized:');
    console.log('✓ Animated skill bars');
    console.log('✓ Mobile navigation');
    console.log('✓ Smooth scrolling');
    console.log('✓ Scroll animations');
});

// ============================================
// Performance Monitoring (Optional)
// ============================================

/**
 * Log page load performance
 * Helps identify optimization opportunities
 */
window.addEventListener('load', () => {
    const loadTime = performance.now();
    console.log(`Page fully loaded in ${Math.round(loadTime)}ms`);
});

// ============================================
// Export functions for testing (if needed)
// ============================================

// Uncomment if using module system
// export { animateSkillBar, validateEmail, handleNavbarScroll };
