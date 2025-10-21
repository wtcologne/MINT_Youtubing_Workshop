/**
 * MINT-YouTubing Workshop - Main JavaScript
 * Vanilla JS for minimal dependencies and optimal performance
 */

// ========================================
// Intersection Observer for Reveal Animations
// ========================================
const observerOptions = {
    threshold: 0.1,
    rootMargin: '0px 0px -50px 0px'
};

const revealObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.classList.add('revealed');
            // Optionally unobserve after revealing (performance)
            revealObserver.unobserve(entry.target);
        }
    });
}, observerOptions);

// Observe all reveal elements
document.addEventListener('DOMContentLoaded', () => {
    const revealElements = document.querySelectorAll('.reveal-element');
    revealElements.forEach(el => revealObserver.observe(el));
});

// ========================================
// Navigation Scroll Effect
// ========================================
let lastScroll = 0;
const nav = document.getElementById('nav');

window.addEventListener('scroll', () => {
    const currentScroll = window.pageYOffset;
    
    // Add shadow on scroll
    if (currentScroll > 0) {
        nav.style.boxShadow = '0 1px 3px rgba(0, 0, 0, 0.1)';
    } else {
        nav.style.boxShadow = 'none';
    }
    
    lastScroll = currentScroll;
});

// ========================================
// Smooth Scroll with Offset for Navigation
// ========================================
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        const href = this.getAttribute('href');
        
        // Skip empty anchors or just "#"
        if (!href || href === '#') {
            e.preventDefault();
            return;
        }
        
        const targetElement = document.querySelector(href);
        
        if (targetElement) {
            e.preventDefault();
            
            const navHeight = document.querySelector('.nav').offsetHeight;
            const targetPosition = targetElement.getBoundingClientRect().top + window.pageYOffset - navHeight - 20;
            
            window.scrollTo({
                top: targetPosition,
                behavior: 'smooth'
            });
        }
    });
});

// ========================================
// Hero Parallax Effect
// ========================================
const heroImage = document.querySelector('.hero-image');

if (heroImage && window.matchMedia('(prefers-reduced-motion: no-preference)').matches) {
    window.addEventListener('scroll', () => {
        const scrolled = window.pageYOffset;
        const heroHeight = document.querySelector('.hero').offsetHeight;
        
        // Only apply parallax while hero is visible
        if (scrolled < heroHeight) {
            const parallaxSpeed = 0.3;
            heroImage.style.transform = `translateY(${scrolled * parallaxSpeed}px)`;
        }
    });
}

// ========================================
// FAQ Accordion
// ========================================
const faqQuestions = document.querySelectorAll('.faq-question');

faqQuestions.forEach(question => {
    question.addEventListener('click', () => {
        const isExpanded = question.getAttribute('aria-expanded') === 'true';
        const answer = question.nextElementSibling;
        
        // Close all other accordions
        faqQuestions.forEach(q => {
            if (q !== question) {
                q.setAttribute('aria-expanded', 'false');
                q.nextElementSibling.classList.remove('active');
            }
        });
        
        // Toggle current accordion
        question.setAttribute('aria-expanded', !isExpanded);
        answer.classList.toggle('active');
    });
});

// ========================================
// Form Handling
// ========================================
const contactForm = document.querySelector('.contact-form');

if (contactForm) {
    contactForm.addEventListener('submit', (e) => {
        e.preventDefault();
        
        // Get form data
        const formData = new FormData(contactForm);
        const data = Object.fromEntries(formData);
        
        // In production, this would send to a backend
        // For now, show a simple alert
        alert(`Vielen Dank für Ihre Nachricht, ${data.name}!\n\nWir werden uns in Kürze bei Ihnen unter ${data.email} melden.`);
        
        // Reset form
        contactForm.reset();
        
        // You could implement actual form submission here:
        /*
        fetch('/api/contact', {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json',
            },
            body: JSON.stringify(data),
        })
        .then(response => response.json())
        .then(data => {
            console.log('Success:', data);
            alert('Nachricht erfolgreich gesendet!');
            contactForm.reset();
        })
        .catch((error) => {
            console.error('Error:', error);
            alert('Ein Fehler ist aufgetreten. Bitte versuchen Sie es erneut.');
        });
        */
    });
}

// ========================================
// Keyboard Navigation Enhancement
// ========================================
document.addEventListener('keydown', (e) => {
    // Trap focus in FAQ when using keyboard
    if (e.key === 'Escape') {
        const expandedFaq = document.querySelector('.faq-question[aria-expanded="true"]');
        if (expandedFaq) {
            expandedFaq.setAttribute('aria-expanded', 'false');
            expandedFaq.nextElementSibling.classList.remove('active');
        }
    }
});

// ========================================
// Loading Performance: Lazy Load Images
// ========================================
// Modern browsers support native lazy loading via loading="lazy"
// This is a fallback for older browsers
if ('IntersectionObserver' in window) {
    const imageObserver = new IntersectionObserver((entries, observer) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                const img = entry.target;
                if (img.dataset.src) {
                    img.src = img.dataset.src;
                    img.removeAttribute('data-src');
                    imageObserver.unobserve(img);
                }
            }
        });
    });
    
    // Observe images with data-src attribute (if any are added)
    document.querySelectorAll('img[data-src]').forEach(img => {
        imageObserver.observe(img);
    });
}

// ========================================
// Console Info
// ========================================
console.log('%c🎬 MINT-YouTubing Workshop', 'font-size: 20px; font-weight: bold; color: #0071e3;');
console.log('%cEntwickelt mit ❤️ für LekkerWissen', 'font-size: 12px; color: #6e6e73;');
console.log('%cIn Kooperation mit zdi-Netzwerk NRW', 'font-size: 12px; color: #6e6e73;');

