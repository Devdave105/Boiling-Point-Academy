// ============================================
// PRELOADER
// ============================================

// Create preloader HTML and inject into page
document.addEventListener('DOMContentLoaded', () => {
    // Create preloader element
    const preloader = document.createElement('div');
    preloader.id = 'preloader';
    preloader.className = 'preloader';
    
    preloader.innerHTML = `
        <div class="preloader-content">
            <div class="preloader-logo">
                <svg width="80" height="80" viewBox="0 0 50 50" fill="none" xmlns="http://www.w3.org/2000/svg">
                    <circle cx="25" cy="25" r="24" stroke="#FF6B35" stroke-width="2"/>
                    <path d="M25 10L30 20H20L25 10Z" fill="#FF6B35"/>
                    <rect x="18" y="22" width="14" height="8" fill="#4ECDC4"/>
                    <path d="M15 30H35V38C35 39.1046 34.1046 40 33 40H17C15.8954 40 15 39.1046 15 38V30Z" fill="#FFE66D"/>
                </svg>
            </div>
            <h1 class="preloader-title">Boiling Point Academy</h1>
            <p class="preloader-subtitle">Best School in Benin</p>
            <div class="spinner">
                <div class="spinner-ring"></div>
                <div class="spinner-ring"></div>
                <div class="spinner-ring"></div>
            </div>
        </div>
    `;
    
    // Add preloader styles
    const style = document.createElement('style');
    style.textContent = `
        .preloader {
            position: fixed;
            top: 0;
            left: 0;
            width: 100%;
            height: 100%;
            background: linear-gradient(135deg, #FF6B35 0%, #4ECDC4 100%);
            display: flex;
            align-items: center;
            justify-content: center;
            z-index: 99999;
            transition: opacity 0.5s ease, visibility 0.5s ease;
        }
        
        .preloader.fade-out {
            opacity: 0;
            visibility: hidden;
        }
        
        .preloader-content {
            text-align: center;
            animation: fadeInUp 0.8s ease;
        }
        
        .preloader-logo {
            margin-bottom: 24px;
            animation: bounce 1.5s infinite;
        }
        
        .preloader-logo svg {
            filter: drop-shadow(0 4px 8px rgba(0, 0, 0, 0.2));
        }
        
        .preloader-title {
            font-family: 'Fredoka', sans-serif;
            font-size: 36px;
            font-weight: 700;
            color: #ffffff;
            margin-bottom: 8px;
            text-shadow: 2px 2px 4px rgba(0, 0, 0, 0.2);
        }
        
        .preloader-subtitle {
            font-size: 18px;
            font-weight: 600;
            color: #ffffff;
            margin-bottom: 32px;
            text-shadow: 1px 1px 2px rgba(0, 0, 0, 0.2);
            letter-spacing: 1px;
        }
        
        .spinner {
            display: flex;
            justify-content: center;
            align-items: center;
            gap: 8px;
        }
        
        .spinner-ring {
            width: 12px;
            height: 12px;
            border-radius: 50%;
            background: #ffffff;
            animation: pulse 1.4s infinite ease-in-out;
            box-shadow: 0 2px 4px rgba(0, 0, 0, 0.2);
        }
        
        .spinner-ring:nth-child(1) {
            animation-delay: -0.32s;
        }
        
        .spinner-ring:nth-child(2) {
            animation-delay: -0.16s;
        }
        
        @keyframes fadeInUp {
            from {
                opacity: 0;
                transform: translateY(30px);
            }
            to {
                opacity: 1;
                transform: translateY(0);
            }
        }
        
        @keyframes bounce {
            0%, 100% {
                transform: translateY(0);
            }
            50% {
                transform: translateY(-10px);
            }
        }
        
        @keyframes pulse {
            0%, 80%, 100% {
                transform: scale(0.8);
                opacity: 0.5;
            }
            40% {
                transform: scale(1.2);
                opacity: 1;
            }
        }
        
        @media (max-width: 480px) {
            .preloader-title {
                font-size: 28px;
            }
            
            .preloader-subtitle {
                font-size: 16px;
            }
            
            .preloader-logo svg {
                width: 60px;
                height: 60px;
            }
        }
    `;
    
    // Inject preloader and styles into page
    document.head.appendChild(style);
    document.body.appendChild(preloader);
    
    // Hide body content initially
    document.body.style.overflow = 'hidden';
    
    // Remove preloader after 2 seconds
    setTimeout(() => {
        preloader.classList.add('fade-out');
        document.body.style.overflow = 'auto';
        
        // Remove preloader from DOM after fade out
        setTimeout(() => {
            preloader.remove();
            style.remove();
        }, 500);
    }, 2000);
});

// ============================================
// MOBILE NAVIGATION TOGGLE
// ============================================

const mobileToggle = document.querySelector('.mobile-toggle');
const navMenu = document.querySelector('.nav-menu');
const navLinks = document.querySelectorAll('.nav-link');

mobileToggle.addEventListener('click', () => {
    navMenu.classList.toggle('active');
    
    // Animate hamburger icon
    const spans = mobileToggle.querySelectorAll('span');
    if (navMenu.classList.contains('active')) {
        spans[0].style.transform = 'rotate(45deg) translate(5px, 5px)';
        spans[1].style.opacity = '0';
        spans[2].style.transform = 'rotate(-45deg) translate(7px, -6px)';
    } else {
        spans[0].style.transform = 'none';
        spans[1].style.opacity = '1';
        spans[2].style.transform = 'none';
    }
});

// Close mobile menu when clicking on a link
navLinks.forEach(link => {
    link.addEventListener('click', () => {
        navMenu.classList.remove('active');
        const spans = mobileToggle.querySelectorAll('span');
        spans[0].style.transform = 'none';
        spans[1].style.opacity = '1';
        spans[2].style.transform = 'none';
    });
});

// ============================================
// SMOOTH SCROLLING FOR NAVIGATION
// ============================================

navLinks.forEach(link => {
    link.addEventListener('click', (e) => {
        const href = link.getAttribute('href');
        
        // Only handle internal links
        if (href.startsWith('#')) {
            e.preventDefault();
            const targetId = href.substring(1);
            const targetSection = document.getElementById(targetId);
            
            if (targetSection) {
                const navHeight = document.querySelector('.navbar').offsetHeight;
                const targetPosition = targetSection.offsetTop - navHeight;
                
                window.scrollTo({
                    top: targetPosition,
                    behavior: 'smooth'
                });
                
                // Update active link
                navLinks.forEach(l => l.classList.remove('active'));
                link.classList.add('active');
            }
        }
    });
});

// ============================================
// NAVBAR SCROLL EFFECT
// ============================================

const navbar = document.querySelector('.navbar');
let lastScroll = 0;

window.addEventListener('scroll', () => {
    const currentScroll = window.pageYOffset;
    
    if (currentScroll > 100) {
        navbar.style.boxShadow = '0 4px 20px rgba(0,0,0,0.1)';
    } else {
        navbar.style.boxShadow = '0 4px 16px rgba(0,0,0,0.12)';
    }
    
    lastScroll = currentScroll;
});

// ============================================
// ACTIVE SECTION HIGHLIGHTING
// ============================================

const sections = document.querySelectorAll('section[id]');

function highlightActiveSection() {
    const scrollY = window.pageYOffset;
    
    sections.forEach(section => {
        const sectionHeight = section.offsetHeight;
        const sectionTop = section.offsetTop - 100;
        const sectionId = section.getAttribute('id');
        const correspondingLink = document.querySelector(`.nav-link[href="#${sectionId}"]`);
        
        if (scrollY > sectionTop && scrollY <= sectionTop + sectionHeight) {
            navLinks.forEach(link => link.classList.remove('active'));
            if (correspondingLink) {
                correspondingLink.classList.add('active');
            }
        }
    });
}

window.addEventListener('scroll', highlightActiveSection);

// ============================================
// MODAL FUNCTIONALITY
// ============================================

const modal = document.getElementById('modal');
const successModal = document.getElementById('successModal');
const ctaButtons = document.querySelectorAll('.cta-button');

// Show modal when any CTA button is clicked
ctaButtons.forEach(button => {
    button.addEventListener('click', (e) => {
        e.preventDefault();
        showModal();
    });
});

function showModal() {
    modal.classList.add('active');
    document.body.style.overflow = 'hidden';
}

function closeModal() {
    modal.classList.remove('active');
    document.body.style.overflow = 'auto';
}

function showSuccessModal() {
    successModal.classList.add('active');
    document.body.style.overflow = 'hidden';
}

function closeSuccessModal() {
    successModal.classList.remove('active');
    document.body.style.overflow = 'auto';
}

// Make functions global so they can be called from HTML onclick
window.closeModal = closeModal;
window.closeSuccessModal = closeSuccessModal;

// Close modal when clicking the close button
const modalClose = document.querySelector('.modal-close');
if (modalClose) {
    modalClose.addEventListener('click', closeModal);
}

// Close modal when clicking the "Got it" button
const modalButtons = document.querySelectorAll('.modal-content .btn-primary');
modalButtons.forEach(button => {
    button.addEventListener('click', closeModal);
});

// Close modal when clicking outside the modal content
modal.addEventListener('click', (e) => {
    if (e.target === modal) {
        closeModal();
    }
});

successModal.addEventListener('click', (e) => {
    if (e.target === successModal) {
        closeSuccessModal();
    }
});

// Close modal with Escape key
document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') {
        if (modal.classList.contains('active')) {
            closeModal();
        }
        if (successModal.classList.contains('active')) {
            closeSuccessModal();
        }
    }
});

// ============================================
// CONTACT FORM HANDLING
// ============================================

const contactForm = document.getElementById('contactForm');

if (contactForm) {
    contactForm.addEventListener('submit', (e) => {
        e.preventDefault();
        showSuccessModal();
        contactForm.reset();
    });
}

// ============================================
// SCROLL ANIMATIONS
// ============================================

const observerOptions = {
    threshold: 0.1,
    rootMargin: '0px 0px -50px 0px'
};

const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.style.opacity = '1';
            entry.target.style.transform = 'translateY(0)';
        }
    });
}, observerOptions);

// Observe all cards and major elements
const animatedElements = document.querySelectorAll(`
    .program-card,
    .facility-card,
    .testimonial-card,
    .blog-card,
    .service-card,
    .gallery-item,
    .feature-item,
    .about-image,
    .about-content
`);

animatedElements.forEach(element => {
    element.style.opacity = '0';
    element.style.transform = 'translateY(30px)';
    element.style.transition = 'opacity 0.6s ease, transform 0.6s ease';
    observer.observe(element);
});

// ============================================
// COUNTER ANIMATION FOR STATS
// ============================================

function animateCounter(element, target, duration = 2000) {
    const start = 0;
    const increment = target / (duration / 16);
    let current = start;
    
    const timer = setInterval(() => {
        current += increment;
        if (current >= target) {
            element.textContent = target + (element.dataset.suffix || '');
            clearInterval(timer);
        } else {
            element.textContent = Math.floor(current) + (element.dataset.suffix || '');
        }
    }, 16);
}

// Animate stats when they come into view
const statsObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting && !entry.target.dataset.animated) {
            const statItems = entry.target.querySelectorAll('.stat-item h3');
            statItems.forEach(item => {
                const text = item.textContent;
                const number = parseInt(text);
                const suffix = text.replace(number, '');
                item.dataset.suffix = suffix;
                animateCounter(item, number);
            });
            entry.target.dataset.animated = 'true';
        }
    });
}, { threshold: 0.5 });

const heroStats = document.querySelector('.hero-stats');
if (heroStats) {
    statsObserver.observe(heroStats);
}

// ============================================
// GALLERY LIGHTBOX EFFECT
// ============================================

const galleryItems = document.querySelectorAll('.gallery-item');

galleryItems.forEach(item => {
    item.addEventListener('click', () => {
        // Add a subtle scale effect
        item.style.transform = 'scale(0.95)';
        setTimeout(() => {
            item.style.transform = 'scale(1)';
        }, 200);
    });
});

// ============================================
// TESTIMONIAL HELPFUL BUTTON
// ============================================

const helpfulButtons = document.querySelectorAll('.testimonial-helpful');

helpfulButtons.forEach(button => {
    button.addEventListener('click', (e) => {
        e.stopPropagation(); // Prevent triggering CTA modal
        
        const currentText = button.textContent;
        const match = currentText.match(/\d+/);
        
        if (match && !button.dataset.clicked) {
            const currentCount = parseInt(match[0]);
            const newCount = currentCount + 1;
            button.textContent = `Helpful (${newCount})`;
            button.dataset.clicked = 'true';
            button.style.background = 'rgba(78, 205, 196, 0.1)';
            button.style.borderColor = '#4ECDC4';
            button.style.color = '#4ECDC4';
            
            // Add a subtle animation
            button.style.transform = 'scale(1.1)';
            setTimeout(() => {
                button.style.transform = 'scale(1)';
            }, 200);
        }
    });
});

// ============================================
// LAZY LOADING IMAGES
// ============================================

if ('IntersectionObserver' in window) {
    const imageObserver = new IntersectionObserver((entries, observer) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                const img = entry.target;
                if (img.dataset.src) {
                    img.src = img.dataset.src;
                    img.removeAttribute('data-src');
                }
                observer.unobserve(img);
            }
        });
    });
    
    const lazyImages = document.querySelectorAll('img[data-src]');
    lazyImages.forEach(img => imageObserver.observe(img));
}

// ============================================
// SCROLL TO TOP FUNCTIONALITY
// ============================================

// Create scroll to top button dynamically
const scrollTopBtn = document.createElement('button');
scrollTopBtn.innerHTML = '↑';
scrollTopBtn.className = 'scroll-to-top';
scrollTopBtn.style.cssText = `
    position: fixed;
    bottom: 30px;
    right: 30px;
    width: 50px;
    height: 50px;
    background: linear-gradient(135deg, #FF6B35 0%, #F7931E 100%);
    color: white;
    border: none;
    border-radius: 50%;
    font-size: 24px;
    cursor: pointer;
    opacity: 0;
    visibility: hidden;
    transition: all 0.3s ease;
    box-shadow: 0 4px 12px rgba(255, 107, 53, 0.3);
    z-index: 999;
`;

document.body.appendChild(scrollTopBtn);

window.addEventListener('scroll', () => {
    if (window.pageYOffset > 300) {
        scrollTopBtn.style.opacity = '1';
        scrollTopBtn.style.visibility = 'visible';
    } else {
        scrollTopBtn.style.opacity = '0';
        scrollTopBtn.style.visibility = 'hidden';
    }
});

scrollTopBtn.addEventListener('click', () => {
    window.scrollTo({
        top: 0,
        behavior: 'smooth'
    });
});

scrollTopBtn.addEventListener('mouseenter', () => {
    scrollTopBtn.style.transform = 'translateY(-5px)';
    scrollTopBtn.style.boxShadow = '0 6px 20px rgba(255, 107, 53, 0.4)';
});

scrollTopBtn.addEventListener('mouseleave', () => {
    scrollTopBtn.style.transform = 'translateY(0)';
    scrollTopBtn.style.boxShadow = '0 4px 12px rgba(255, 107, 53, 0.3)';
});

// ============================================
// PREVENT FORM RESUBMISSION ON PAGE REFRESH
// ============================================

if (window.history.replaceState) {
    window.history.replaceState(null, null, window.location.href);
}

// ============================================
// CONSOLE BRANDING
// ============================================

console.log(
    '%cBoiling Point Academy',
    'color: #FF6B35; font-size: 24px; font-weight: bold; font-family: Fredoka;'
);
console.log(
    '%cWe Set Academic Pace; Others Follow',
    'color: #4ECDC4; font-size: 14px; font-weight: 600;'
);
console.log(
    '%c📍 12, Otabor Street, Opp. UNIBEN Main Gate, EDPA, Benin City',
    'color: #7F8C8D; font-size: 12px;'
);
console.log(
    '%c📞 08168591689 | 08133355411',
    'color: #7F8C8D; font-size: 12px;'
);