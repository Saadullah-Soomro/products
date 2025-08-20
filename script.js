// Initialize AOS (Animate On Scroll)
document.addEventListener('DOMContentLoaded', function() {
    AOS.init({
        duration: 1000,
        once: true,
        offset: 100,
        easing: 'ease-out-cubic'
    });
    
    initializeApp();
});

function initializeApp() {
    // Initialize all functionality
    initThemeToggle();
    initMobileMenu();
    initSmoothScrolling();
    initScrollEffects();
    initAnimatedCounters();
    initParallaxEffect();
    initFormHandling();
    initAccessibility();
}

// Theme Toggle Functionality
function initThemeToggle() {
    const themeToggle = document.getElementById('theme-toggle');
    const body = document.body;
    const icon = themeToggle.querySelector('i');
    
    // Check for saved theme preference or default to light mode
    const savedTheme = localStorage.getItem('theme') || 'light';
    setTheme(savedTheme);
    
    themeToggle.addEventListener('click', () => {
        const currentTheme = body.getAttribute('data-theme') || 'light';
        const newTheme = currentTheme === 'light' ? 'dark' : 'light';
        setTheme(newTheme);
        localStorage.setItem('theme', newTheme);
        
        // Add a little animation to the theme toggle button
        themeToggle.style.transform = 'scale(0.9)';
        setTimeout(() => {
            themeToggle.style.transform = 'scale(1)';
        }, 150);
    });
    
    function setTheme(theme) {
        body.setAttribute('data-theme', theme);
        icon.className = theme === 'light' ? 'fas fa-moon' : 'fas fa-sun';
    }
}

// Enhanced Mobile Menu Functionality
function initMobileMenu() {
    const hamburger = document.getElementById('hamburger');
    const navMenu = document.querySelector('.nav-menu');
    const navLinks = document.querySelectorAll('.nav-link');
    const navbar = document.querySelector('.navbar');
    
    // Improved hamburger click handling
    hamburger.addEventListener('click', (e) => {
        e.stopPropagation();
        toggleMobileMenu();
    });
    
    // Enhanced touch handling for mobile menu
    hamburger.addEventListener('touchstart', (e) => {
        e.preventDefault();
        toggleMobileMenu();
    });
    
    function toggleMobileMenu() {
        const isActive = hamburger.classList.contains('active');
        hamburger.classList.toggle('active');
        navMenu.classList.toggle('active');
        
        // Prevent scrolling when menu is open
        document.body.style.overflow = !isActive ? 'hidden' : '';
        
        // Add backdrop blur to navbar when menu is open
        if (!isActive) {
            navbar.style.backdropFilter = 'blur(15px)';
        } else {
            navbar.style.backdropFilter = 'blur(10px)';
        }
    }
    
    // Close menu when clicking on a link
    navLinks.forEach(link => {
        link.addEventListener('click', (e) => {
            closeMobileMenu();
        });
        
        // Touch events for better mobile response
        link.addEventListener('touchend', (e) => {
            setTimeout(() => closeMobileMenu(), 100);
        });
    });
    
    // Close menu when clicking outside
    document.addEventListener('click', (e) => {
        if (!hamburger.contains(e.target) && !navMenu.contains(e.target)) {
            closeMobileMenu();
        }
    });
    
    // Close menu on escape key
    document.addEventListener('keydown', (e) => {
        if (e.key === 'Escape' && navMenu.classList.contains('active')) {
            closeMobileMenu();
        }
    });
    
    // Handle orientation change
    window.addEventListener('orientationchange', () => {
        setTimeout(() => {
            closeMobileMenu();
        }, 500);
    });
    
    function closeMobileMenu() {
        hamburger.classList.remove('active');
        navMenu.classList.remove('active');
        document.body.style.overflow = '';
        navbar.style.backdropFilter = 'blur(10px)';
    }
}

// Smooth Scrolling Navigation
function initSmoothScrolling() {
    const navLinks = document.querySelectorAll('.nav-link');
    const ctaButtons = document.querySelectorAll('#hero-cta, #main-cta');
    
    navLinks.forEach(link => {
        link.addEventListener('click', (e) => {
            e.preventDefault();
            const targetId = link.getAttribute('href').substring(1);
            const targetSection = document.getElementById(targetId);
            
            if (targetSection) {
                const offsetTop = targetSection.offsetTop - 80; // Account for fixed navbar
                window.scrollTo({
                    top: offsetTop,
                    behavior: 'smooth'
                });
            }
        });
    });
    
    // CTA buttons scroll to sign-up section
    ctaButtons.forEach(button => {
        button.addEventListener('click', () => {
            const ctaSection = document.getElementById('cta');
            const offsetTop = ctaSection.offsetTop - 80;
            window.scrollTo({
                top: offsetTop,
                behavior: 'smooth'
            });
            
            // Add click animation
            button.style.transform = 'scale(0.95)';
            setTimeout(() => {
                button.style.transform = 'scale(1)';
            }, 150);
        });
    });
}

// Scroll Effects (Navbar transparency, active links)
function initScrollEffects() {
    const navbar = document.getElementById('navbar');
    const sections = document.querySelectorAll('section');
    const navLinks = document.querySelectorAll('.nav-link');
    
    window.addEventListener('scroll', () => {
        const scrollY = window.scrollY;
        
        // Navbar scroll effect
        if (scrollY > 100) {
            navbar.classList.add('scrolled');
        } else {
            navbar.classList.remove('scrolled');
        }
        
        // Active link highlighting
        let current = '';
        sections.forEach(section => {
            const sectionTop = section.offsetTop - 120;
            const sectionHeight = section.clientHeight;
            
            if (scrollY >= sectionTop && scrollY < sectionTop + sectionHeight) {
                current = section.getAttribute('id');
            }
        });
        
        navLinks.forEach(link => {
            link.classList.remove('active');
            if (link.getAttribute('href').substring(1) === current) {
                link.classList.add('active');
            }
        });
    });
}

// Animated Counters for Statistics
function initAnimatedCounters() {
    const stats = document.querySelectorAll('.stat-number');
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                animateCounter(entry.target);
                observer.unobserve(entry.target);
            }
        });
    }, { threshold: 0.5 });
    
    stats.forEach(stat => {
        observer.observe(stat);
    });
    
    function animateCounter(element) {
        const target = element.textContent;
        let current = 0;
        const increment = target.includes('M') ? 50000 : 
                         target.includes('%') ? 2 : 1;
        const duration = 2000;
        const stepTime = duration / (parseInt(target) || 100);
        
        const timer = setInterval(() => {
            if (target.includes('M')) {
                current += increment;
                if (current >= 2000000) {
                    element.textContent = '2M+';
                    clearInterval(timer);
                } else {
                    element.textContent = (current / 1000000).toFixed(1) + 'M+';
                }
            } else if (target.includes('%')) {
                current += increment;
                if (current >= 99.9) {
                    element.textContent = '99.9%';
                    clearInterval(timer);
                } else {
                    element.textContent = current.toFixed(1) + '%';
                }
            } else if (target.includes('24/7')) {
                element.textContent = '24/7';
                clearInterval(timer);
            }
        }, stepTime);
    }
}

// Parallax Effect for Hero Section
function initParallaxEffect() {
    const hero = document.querySelector('.hero');
    const heroImage = document.querySelector('.hero-img');
    const floatingShapes = document.querySelectorAll('.shape');
    
    window.addEventListener('scroll', () => {
        const scrollY = window.scrollY;
        const heroHeight = hero.offsetHeight;
        
        if (scrollY < heroHeight) {
            // Parallax effect for hero image
            if (heroImage) {
                heroImage.style.transform = `translateY(${scrollY * 0.2}px)`;
            }
            
            // Different parallax speeds for floating shapes
            floatingShapes.forEach((shape, index) => {
                const speed = 0.1 + (index * 0.05);
                shape.style.transform = `translateY(${scrollY * speed}px)`;
            });
        }
    });
}

// Enhanced Intersection Observer for Fade-in Animations
function initScrollAnimations() {
    const observerOptions = {
        threshold: 0.1,
        rootMargin: '0px 0px -50px 0px'
    };
    
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('visible');
                
                // Add staggered animation for child elements
                const children = entry.target.querySelectorAll('.feature-card, .testimonial-card');
                children.forEach((child, index) => {
                    setTimeout(() => {
                        child.style.opacity = '1';
                        child.style.transform = 'translateY(0)';
                    }, index * 100);
                });
            }
        });
    }, observerOptions);
    
    const fadeElements = document.querySelectorAll('.fade-in');
    fadeElements.forEach(el => observer.observe(el));
}

// Form Handling and User Interaction
function initFormHandling() {
    const ctaButtons = document.querySelectorAll('.btn-primary');
    const demoButtons = document.querySelectorAll('.btn-secondary');
    
    ctaButtons.forEach(button => {
        button.addEventListener('click', (e) => {
            // Add loading state
            const originalText = button.innerHTML;
            button.innerHTML = '<i class="fas fa-spinner fa-spin"></i> Loading...';
            button.disabled = true;
            
            // Simulate API call
            setTimeout(() => {
                button.innerHTML = '<i class="fas fa-check"></i> Success!';
                setTimeout(() => {
                    button.innerHTML = originalText;
                    button.disabled = false;
                    
                    // Use mobile-optimized notification
                    if (window.innerWidth <= 768) {
                        showMobileNotification('Free trial started! Check your email for details.', 'success');
                    } else {
                        showNotification('Free trial started! Check your email for details.', 'success');
                    }
                }, 1000);
            }, 2000);
        });
    });
    
    demoButtons.forEach(button => {
        button.addEventListener('click', () => {
            if (window.innerWidth <= 768) {
                showMobileNotification('Demo video would open here!', 'info');
            } else {
                showNotification('Demo video would open here!', 'info');
            }
        });
    });
}

// Notification System
function showNotification(message, type = 'info') {
    const notification = document.createElement('div');
    notification.className = `notification notification-${type}`;
    notification.innerHTML = `
        <div class="notification-content">
            <i class="fas ${getNotificationIcon(type)}"></i>
            <span>${message}</span>
            <button class="notification-close">
                <i class="fas fa-times"></i>
            </button>
        </div>
    `;
    
    document.body.appendChild(notification);
    
    // Add styles for notification
    addNotificationStyles();
    
    // Show notification
    setTimeout(() => {
        notification.classList.add('show');
    }, 100);
    
    // Auto hide after 5 seconds
    setTimeout(() => {
        hideNotification(notification);
    }, 5000);
    
    // Close button functionality
    notification.querySelector('.notification-close').addEventListener('click', () => {
        hideNotification(notification);
    });
    
    function hideNotification(notification) {
        notification.classList.remove('show');
        setTimeout(() => {
            if (notification.parentNode) {
                notification.parentNode.removeChild(notification);
            }
        }, 300);
    }
    
    function getNotificationIcon(type) {
        switch (type) {
            case 'success': return 'fa-check-circle';
            case 'error': return 'fa-exclamation-circle';
            case 'warning': return 'fa-exclamation-triangle';
            default: return 'fa-info-circle';
        }
    }
}

// Add notification styles dynamically
function addNotificationStyles() {
    if (document.getElementById('notification-styles')) return;
    
    const style = document.createElement('style');
    style.id = 'notification-styles';
    style.textContent = `
        .notification {
            position: fixed;
            top: 20px;
            right: 20px;
            background: var(--bg-primary);
            border: 1px solid var(--border-color);
            border-radius: 0.5rem;
            box-shadow: var(--shadow-xl);
            z-index: 10000;
            transform: translateX(100%);
            transition: all 0.3s ease;
            max-width: 400px;
        }
        
        .notification.show {
            transform: translateX(0);
        }
        
        .notification-content {
            display: flex;
            align-items: center;
            gap: 0.75rem;
            padding: 1rem;
            color: var(--text-primary);
        }
        
        .notification-success {
            border-left: 4px solid var(--secondary-color);
        }
        
        .notification-error {
            border-left: 4px solid #ef4444;
        }
        
        .notification-warning {
            border-left: 4px solid var(--accent-color);
        }
        
        .notification-info {
            border-left: 4px solid var(--primary-color);
        }
        
        .notification-close {
            background: none;
            border: none;
            color: var(--text-secondary);
            cursor: pointer;
            padding: 0.25rem;
            margin-left: auto;
            border-radius: 0.25rem;
            transition: all 0.2s ease;
        }
        
        .notification-close:hover {
            background: var(--bg-secondary);
            color: var(--text-primary);
        }
    `;
    document.head.appendChild(style);
}

// Enhanced Scroll Animations
function initAdvancedAnimations() {
    // Typewriter effect for hero title
    const heroTitle = document.querySelector('.hero-title');
    if (heroTitle) {
        const text = heroTitle.textContent;
        heroTitle.textContent = '';
        heroTitle.style.borderRight = '2px solid var(--primary-color)';
        
        let i = 0;
        const typeSpeed = 50;
        
        function typeWriter() {
            if (i < text.length) {
                heroTitle.textContent += text.charAt(i);
                i++;
                setTimeout(typeWriter, typeSpeed);
            } else {
                // Remove cursor after typing is complete
                setTimeout(() => {
                    heroTitle.style.borderRight = 'none';
                }, 1000);
            }
        }
        
        // Start typewriter effect after page load
        setTimeout(typeWriter, 500);
    }
    
    // Floating animation for feature cards
    const featureCards = document.querySelectorAll('.feature-card');
    featureCards.forEach((card, index) => {
        card.addEventListener('mouseenter', () => {
            card.style.animation = `cardHover 0.6s ease forwards`;
        });
        
        card.addEventListener('mouseleave', () => {
            card.style.animation = 'none';
        });
    });
    
    // Add custom keyframes for card hover
    const style = document.createElement('style');
    style.textContent = `
        @keyframes cardHover {
            0% { transform: translateY(0) scale(1); }
            50% { transform: translateY(-10px) scale(1.02); }
            100% { transform: translateY(-8px) scale(1.01); }
        }
    `;
    document.head.appendChild(style);
}

// Enhanced Button Interactions
function initButtonEffects() {
    const buttons = document.querySelectorAll('.btn');
    
    buttons.forEach(button => {
        // Ripple effect on click
        button.addEventListener('click', function(e) {
            const rect = button.getBoundingClientRect();
            const ripple = document.createElement('span');
            const size = Math.max(rect.width, rect.height);
            const x = e.clientX - rect.left - size / 2;
            const y = e.clientY - rect.top - size / 2;
            
            ripple.style.width = ripple.style.height = size + 'px';
            ripple.style.left = x + 'px';
            ripple.style.top = y + 'px';
            ripple.classList.add('ripple');
            
            // Add ripple styles
            if (!document.getElementById('ripple-styles')) {
                const rippleStyle = document.createElement('style');
                rippleStyle.id = 'ripple-styles';
                rippleStyle.textContent = `
                    .ripple {
                        position: absolute;
                        border-radius: 50%;
                        background: rgba(255, 255, 255, 0.5);
                        transform: scale(0);
                        animation: rippleEffect 0.6s linear;
                        pointer-events: none;
                    }
                    
                    @keyframes rippleEffect {
                        to {
                            transform: scale(4);
                            opacity: 0;
                        }
                    }
                `;
                document.head.appendChild(rippleStyle);
            }
            
            button.appendChild(ripple);
            
            setTimeout(() => {
                ripple.remove();
            }, 600);
        });
    });
}

// Accessibility Enhancements
function initAccessibility() {
    // Keyboard navigation for custom elements
    const interactiveElements = document.querySelectorAll('.btn, .nav-link, .theme-toggle');
    
    interactiveElements.forEach(element => {
        element.addEventListener('keydown', (e) => {
            if (e.key === 'Enter' || e.key === ' ') {
                e.preventDefault();
                element.click();
            }
        });
    });
    
    // Announce page changes for screen readers
    let lastSection = '';
    window.addEventListener('scroll', throttle(() => {
        const currentSection = getCurrentSection();
        if (currentSection !== lastSection) {
            announceToScreenReader(`Navigated to ${currentSection} section`);
            lastSection = currentSection;
        }
    }, 500));
    
    function getCurrentSection() {
        const sections = document.querySelectorAll('section');
        for (let section of sections) {
            const rect = section.getBoundingClientRect();
            if (rect.top <= 100 && rect.bottom >= 100) {
                return section.id || 'unknown';
            }
        }
        return 'top';
    }
    
    function announceToScreenReader(message) {
        const announcement = document.createElement('div');
        announcement.setAttribute('aria-live', 'polite');
        announcement.setAttribute('aria-atomic', 'true');
        announcement.style.position = 'absolute';
        announcement.style.left = '-10000px';
        announcement.style.width = '1px';
        announcement.style.height = '1px';
        announcement.style.overflow = 'hidden';
        announcement.textContent = message;
        
        document.body.appendChild(announcement);
        setTimeout(() => {
            document.body.removeChild(announcement);
        }, 1000);
    }
}

// Performance Optimizations
function throttle(func, limit) {
    let inThrottle;
    return function() {
        const args = arguments;
        const context = this;
        if (!inThrottle) {
            func.apply(context, args);
            inThrottle = true;
            setTimeout(() => inThrottle = false, limit);
        }
    }
}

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

// Enhanced Visual Effects
function initVisualEffects() {
    // Mouse follower effect
    const cursor = document.createElement('div');
    cursor.className = 'custom-cursor';
    cursor.style.cssText = `
        position: fixed;
        width: 20px;
        height: 20px;
        background: var(--primary-color);
        border-radius: 50%;
        pointer-events: none;
        z-index: 9999;
        transition: transform 0.1s ease;
        opacity: 0;
    `;
    document.body.appendChild(cursor);
    
    document.addEventListener('mousemove', (e) => {
        cursor.style.left = e.clientX - 10 + 'px';
        cursor.style.top = e.clientY - 10 + 'px';
        cursor.style.opacity = '0.5';
    });
    
    // Hide cursor when not moving
    let mouseTimer;
    document.addEventListener('mousemove', () => {
        clearTimeout(mouseTimer);
        cursor.style.opacity = '0.5';
        mouseTimer = setTimeout(() => {
            cursor.style.opacity = '0';
        }, 2000);
    });
    
    // Scale cursor on interactive elements
    const interactiveElements = document.querySelectorAll('button, a, .feature-card, .testimonial-card');
    interactiveElements.forEach(element => {
        element.addEventListener('mouseenter', () => {
            cursor.style.transform = 'scale(1.5)';
        });
        
        element.addEventListener('mouseleave', () => {
            cursor.style.transform = 'scale(1)';
        });
    });
}

// Dynamic Background Color Based on Scroll
function initDynamicBackground() {
    const sections = document.querySelectorAll('section');
    const colors = [
        'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
        'linear-gradient(135deg, #f093fb 0%, #f5576c 100%)',
        'linear-gradient(135deg, #4facfe 0%, #00f2fe 100%)',
        'linear-gradient(135deg, #43e97b 0%, #38f9d7 100%)'
    ];
    
    window.addEventListener('scroll', throttle(() => {
        sections.forEach((section, index) => {
            const rect = section.getBoundingClientRect();
            if (rect.top <= 0 && rect.bottom >= window.innerHeight / 2) {
                document.body.style.background = colors[index % colors.length];
            }
        });
    }, 100));
}

// Easter Egg: Konami Code
function initEasterEgg() {
    let konamiCode = [];
    const konamiSequence = [
        'ArrowUp', 'ArrowUp', 'ArrowDown', 'ArrowDown',
        'ArrowLeft', 'ArrowRight', 'ArrowLeft', 'ArrowRight',
        'KeyB', 'KeyA'
    ];
    
    document.addEventListener('keydown', (e) => {
        konamiCode.push(e.code);
        
        if (konamiCode.length > konamiSequence.length) {
            konamiCode.shift();
        }
        
        if (konamiCode.join(',') === konamiSequence.join(',')) {
            activateEasterEgg();
            konamiCode = [];
        }
    });
    
    function activateEasterEgg() {
        // Create rainbow effect
        const style = document.createElement('style');
        style.textContent = `
            .easter-egg {
                animation: rainbow 2s linear infinite !important;
            }
            
            @keyframes rainbow {
                0% { filter: hue-rotate(0deg); }
                100% { filter: hue-rotate(360deg); }
            }
        `;
        document.head.appendChild(style);
        
        document.body.classList.add('easter-egg');
        showNotification('🎉 Easter egg activated! Rainbow mode enabled!', 'success');
        
        setTimeout(() => {
            document.body.classList.remove('easter-egg');
            document.head.removeChild(style);
        }, 10000);
    }
}

// Loading Animation
function initLoadingAnimation() {
    window.addEventListener('load', () => {
        const loader = document.createElement('div');
        loader.className = 'page-loader';
        loader.innerHTML = `
            <div class="loader-content">
                <i class="fas fa-cloud-upload-alt loader-icon"></i>
                <div class="loader-text">Loading CloudSync Pro...</div>
                <div class="loader-bar">
                    <div class="loader-progress"></div>
                </div>
            </div>
        `;
        
        // Add loader styles
        const loaderStyles = document.createElement('style');
        loaderStyles.textContent = `
            .page-loader {
                position: fixed;
                top: 0;
                left: 0;
                width: 100%;
                height: 100%;
                background: var(--bg-primary);
                display: flex;
                align-items: center;
                justify-content: center;
                z-index: 10000;
                transition: opacity 0.5s ease;
            }
            
            .loader-content {
                text-align: center;
                color: var(--text-primary);
            }
            
            .loader-icon {
                font-size: 3rem;
                color: var(--primary-color);
                animation: pulse 1.5s ease-in-out infinite;
                margin-bottom: 1rem;
            }
            
            .loader-text {
                font-size: var(--font-size-lg);
                margin-bottom: 2rem;
            }
            
            .loader-bar {
                width: 200px;
                height: 4px;
                background: var(--bg-secondary);
                border-radius: 2px;
                overflow: hidden;
                margin: 0 auto;
            }
            
            .loader-progress {
                height: 100%;
                background: linear-gradient(90deg, var(--primary-color), var(--primary-light));
                width: 0%;
                animation: loadProgress 3s ease forwards;
            }
            
            @keyframes loadProgress {
                0% { width: 0%; }
                100% { width: 100%; }
            }
        `;
        document.head.appendChild(loaderStyles);
        document.body.appendChild(loader);
        
        // Hide loader after animation
        setTimeout(() => {
            loader.style.opacity = '0';
            setTimeout(() => {
                if (loader.parentNode) {
                    loader.parentNode.removeChild(loader);
                    document.head.removeChild(loaderStyles);
                }
            }, 500);
        }, 3000);
    });
}

// Initialize additional features
document.addEventListener('DOMContentLoaded', function() {
    // Initialize all enhanced features
    setTimeout(() => {
        initAdvancedAnimations();
        initButtonEffects();
        initVisualEffects();
        initEasterEgg();
        initLoadingAnimation();
    }, 100);
});

// Window resize handler
window.addEventListener('resize', debounce(() => {
    // Recalculate positions for floating elements
    const floatingCards = document.querySelectorAll('.floating-card');
    floatingCards.forEach(card => {
        if (window.innerWidth <= 768) {
            card.style.position = 'static';
            card.style.transform = 'none';
        } else {
            card.style.position = 'absolute';
        }
    });
}, 250));

// Intersection Observer for lazy loading images
function initLazyLoading() {
    const images = document.querySelectorAll('img[src]');
    const imageObserver = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                const img = entry.target;
                img.style.opacity = '0';
                img.style.transition = 'opacity 0.5s ease';
                
                const tempImg = new Image();
                tempImg.onload = () => {
                    img.style.opacity = '1';
                };
                tempImg.src = img.src;
                
                imageObserver.unobserve(img);
            }
        });
    });
    
    images.forEach(img => imageObserver.observe(img));
}

// Performance monitoring
function initPerformanceMonitoring() {
    // Monitor page load performance
    window.addEventListener('load', () => {
        const loadTime = performance.now();
        console.log(`Page loaded in ${Math.round(loadTime)}ms`);
        
        if (loadTime > 3000) {
            console.warn('Page load time is slow. Consider optimizing images and scripts.');
        }
    });
    
    // Monitor scroll performance
    let scrollCount = 0;
    window.addEventListener('scroll', () => {
        scrollCount++;
        if (scrollCount % 100 === 0) {
            console.log(`Scroll events: ${scrollCount}`);
        }
    });
}

// Error handling
window.addEventListener('error', (e) => {
    console.error('JavaScript error:', e.error);
    showNotification('Something went wrong. Please refresh the page.', 'error');
});

// Mobile-specific optimizations
function initMobileOptimizations() {
    // Detect mobile device
    const isMobile = /Android|webOS|iPhone|iPad|iPod|BlackBerry|IEMobile|Opera Mini/i.test(navigator.userAgent);
    const isTouchDevice = 'ontouchstart' in window || navigator.maxTouchPoints > 0;
    
    if (isMobile || isTouchDevice) {
        // Add mobile class to body
        document.body.classList.add('mobile-device');
        
        // Disable hover animations on mobile
        const style = document.createElement('style');
        style.textContent = `
            .mobile-device .feature-card:hover,
            .mobile-device .testimonial-card:hover,
            .mobile-device .btn:hover {
                transform: none !important;
            }
            
            .mobile-device .custom-cursor {
                display: none !important;
            }
            
            .mobile-device .floating-shapes {
                opacity: 0.5;
            }
        `;
        document.head.appendChild(style);
        
        // Optimize animations for mobile
        AOS.init({
            duration: 600,
            once: true,
            offset: 50,
            easing: 'ease-out-cubic',
            disable: window.innerWidth < 480 // Disable on very small screens
        });
        
        // Touch feedback for buttons
        const buttons = document.querySelectorAll('.btn');
        buttons.forEach(button => {
            button.addEventListener('touchstart', () => {
                button.style.transform = 'scale(0.98)';
                button.style.opacity = '0.8';
            });
            
            button.addEventListener('touchend', () => {
                setTimeout(() => {
                    button.style.transform = 'scale(1)';
                    button.style.opacity = '1';
                }, 100);
            });
        });
        
        // Improve scroll performance on mobile
        let ticking = false;
        function updateOnScroll() {
            // Reduced scroll calculations for mobile
            if (!ticking) {
                requestAnimationFrame(() => {
                    // Only essential scroll effects on mobile
                    const scrollY = window.scrollY;
                    const navbar = document.getElementById('navbar');
                    
                    if (scrollY > 100) {
                        navbar.classList.add('scrolled');
                    } else {
                        navbar.classList.remove('scrolled');
                    }
                    
                    ticking = false;
                });
                ticking = true;
            }
        }
        
        window.addEventListener('scroll', updateOnScroll, { passive: true });
        
        // Handle viewport changes for mobile browsers
        const setVH = () => {
            const vh = window.innerHeight * 0.01;
            document.documentElement.style.setProperty('--vh', `${vh}px`);
        };
        
        setVH();
        window.addEventListener('resize', debounce(setVH, 100));
        window.addEventListener('orientationchange', () => {
            setTimeout(setVH, 500);
        });
    }
}

// Swipe navigation for mobile
function initSwipeNavigation() {
    if (!('ontouchstart' in window)) return;
    
    let startX = 0;
    let startY = 0;
    let distX = 0;
    let distY = 0;
    const threshold = 50;
    
    document.addEventListener('touchstart', (e) => {
        startX = e.touches[0].clientX;
        startY = e.touches[0].clientY;
    }, { passive: true });
    
    document.addEventListener('touchmove', (e) => {
        if (!startX || !startY) return;
        
        distX = e.touches[0].clientX - startX;
        distY = e.touches[0].clientY - startY;
    }, { passive: true });
    
    document.addEventListener('touchend', () => {
        if (Math.abs(distX) > Math.abs(distY) && Math.abs(distX) > threshold) {
            if (distX > 0) {
                // Swipe right - could navigate to previous section
                console.log('Swipe right detected');
            } else {
                // Swipe left - could navigate to next section
                console.log('Swipe left detected');
            }
        }
        
        startX = 0;
        startY = 0;
        distX = 0;
        distY = 0;
    }, { passive: true });
}

// Enhanced notification system for mobile
function showMobileNotification(message, type = 'info') {
    const isMobile = window.innerWidth <= 768;
    
    if (isMobile) {
        // Create mobile-optimized notification
        const notification = document.createElement('div');
        notification.className = `mobile-notification notification-${type}`;
        notification.innerHTML = `
            <div class="mobile-notification-content">
                <i class="fas ${getNotificationIcon(type)}"></i>
                <span>${message}</span>
            </div>
        `;
        
        // Mobile notification styles
        const style = document.createElement('style');
        style.textContent = `
            .mobile-notification {
                position: fixed;
                bottom: 20px;
                left: 20px;
                right: 20px;
                background: var(--bg-primary);
                border: 1px solid var(--border-color);
                border-radius: 0.75rem;
                box-shadow: var(--shadow-xl);
                z-index: 10000;
                transform: translateY(100%);
                transition: all 0.3s ease;
            }
            
            .mobile-notification.show {
                transform: translateY(0);
            }
            
            .mobile-notification-content {
                display: flex;
                align-items: center;
                gap: 0.75rem;
                padding: 1rem;
                color: var(--text-primary);
                font-size: var(--font-size-base);
            }
        `;
        
        if (!document.getElementById('mobile-notification-styles')) {
            style.id = 'mobile-notification-styles';
            document.head.appendChild(style);
        }
        
        document.body.appendChild(notification);
        
        setTimeout(() => {
            notification.classList.add('show');
        }, 100);
        
        setTimeout(() => {
            notification.classList.remove('show');
            setTimeout(() => {
                if (notification.parentNode) {
                    notification.parentNode.removeChild(notification);
                }
            }, 300);
        }, 3000);
    } else {
        showNotification(message, type);
    }
    
    function getNotificationIcon(type) {
        switch (type) {
            case 'success': return 'fa-check-circle';
            case 'error': return 'fa-exclamation-circle';
            case 'warning': return 'fa-exclamation-triangle';
            default: return 'fa-info-circle';
        }
    }
}

// Initialize all features when DOM is ready
document.addEventListener('DOMContentLoaded', () => {
    initLazyLoading();
    initPerformanceMonitoring();
    initMobileOptimizations();
    initSwipeNavigation();
    
    // Add smooth reveal animation for the entire page
    document.body.style.opacity = '0';
    document.body.style.transition = 'opacity 0.5s ease';
    
    setTimeout(() => {
        document.body.style.opacity = '1';
    }, 100);
});

// Service Worker registration (for PWA-like experience)
if ('serviceWorker' in navigator) {
    window.addEventListener('load', () => {
        // We would register a service worker here in a real application
        console.log('Service Worker support detected');
    });
}
