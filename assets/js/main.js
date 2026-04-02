/**
 * PergoClean - Main JavaScript
 * Handles Before/After slider, navigation, forms, and animations
 */

(function() {
    'use strict';

    // ===================================
    // Before/After Slider Functionality
    // ===================================
    function initBeforeAfterSliders() {
        const sliders = document.querySelectorAll('.before-after-slider');
        
        sliders.forEach(slider => {
            const beforeImage = slider.querySelector('.before-image');
            const sliderLine = slider.querySelector('.slider-line');
            
            if (!beforeImage || !sliderLine) return;
            
            let isDragging = false;
            
            // Mouse events
            slider.addEventListener('mousedown', startDrag);
            document.addEventListener('mousemove', drag);
            document.addEventListener('mouseup', endDrag);
            
            // Touch events
            slider.addEventListener('touchstart', startDrag);
            document.addEventListener('touchmove', drag);
            document.addEventListener('touchend', endDrag);
            
            function startDrag(e) {
                isDragging = true;
                slider.style.cursor = 'grabbing';
            }
            
            function drag(e) {
                if (!isDragging) return;
                
                const rect = slider.getBoundingClientRect();
                const x = (e.clientX || e.touches[0].clientX) - rect.left;
                const percentage = Math.max(0, Math.min(100, (x / rect.width) * 100));
                
                beforeImage.style.clipPath = `inset(0px ${100 - percentage}% 0px 0px)`;
                sliderLine.style.left = `${percentage}%`;
            }
            
            function endDrag() {
                isDragging = false;
                slider.style.cursor = 'col-resize';
            }
        });
    }

    // ===================================
    // Navigation Scroll Effect
    // ===================================
    function initNavigationScroll() {
        const nav = document.querySelector('nav.fixed');
        if (!nav) return;
        
        let lastScroll = 0;
        
        window.addEventListener('scroll', () => {
            const currentScroll = window.pageYOffset;
            
            if (currentScroll > 100) {
                nav.classList.add('scrolled');
            } else {
                nav.classList.remove('scrolled');
            }
            
            lastScroll = currentScroll;
        });
    }

    // ===================================
    // Smooth Scroll for Anchor Links
    // ===================================
    function initSmoothScroll() {
        document.querySelectorAll('a[href^="#"]').forEach(anchor => {
            anchor.addEventListener('click', function(e) {
                const href = this.getAttribute('href');
                
                if (href === '#' || !href) return;
                
                e.preventDefault();
                const target = document.querySelector(href);
                
                if (target) {
                    const navHeight = document.querySelector('nav.fixed')?.offsetHeight || 0;
                    const targetPosition = target.offsetTop - navHeight;
                    
                    window.scrollTo({
                        top: targetPosition,
                        behavior: 'smooth'
                    });
                }
            });
        });
    }

    // ===================================
    // FAQ Accordion
    // ===================================
    function initFAQAccordion() {
        const faqButtons = document.querySelectorAll('#faq button');
        
        faqButtons.forEach(button => {
            button.addEventListener('click', () => {
                const content = button.nextElementSibling;
                const icon = button.querySelector('i');
                
                if (content && icon) {
                    const isExpanded = content.style.maxHeight;
                    
                    // Close all other items
                    faqButtons.forEach(otherButton => {
                        const otherContent = otherButton.nextElementSibling;
                        const otherIcon = otherButton.querySelector('i');
                        
                        if (otherContent && otherIcon && otherButton !== button) {
                            otherContent.style.maxHeight = null;
                            otherIcon.style.transform = 'rotate(0deg)';
                        }
                    });
                    
                    // Toggle current item
                    if (isExpanded) {
                        content.style.maxHeight = null;
                        icon.style.transform = 'rotate(0deg)';
                    } else {
                        content.style.maxHeight = content.scrollHeight + 'px';
                        icon.style.transform = 'rotate(180deg)';
                    }
                }
            });
        });
    }

    // ===================================
    // Price Calculator Form
    // ===================================
    function initPriceCalculator() {
        const form = document.getElementById('price-calculator-form');
        if (!form) return;
        
        form.addEventListener('submit', function(e) {
            e.preventDefault();
            
            const formData = new FormData(form);
            const data = Object.fromEntries(formData);
            
            // Calculate price (example calculation)
            const width = parseFloat(data.width) || 0;
            const length = parseFloat(data.length) || 0;
            const area = width * length;
            
            let basePrice = 150; // Base price in TL
            let dirtMultiplier = 1;
            
            if (data.dirtLevel === 'hafif') dirtMultiplier = 1;
            else if (data.dirtLevel === 'orta') dirtMultiplier = 1.3;
            else if (data.dirtLevel === 'yogun') dirtMultiplier = 1.6;
            
            const totalPrice = Math.round(basePrice + (area * 50 * dirtMultiplier));
            
            // Show success message
            showNotification(`Fiyat Teklifi: ${totalPrice} TL\nEn kısa sürede size ulaşacağız!`, 'success');
            
            // Here you would typically send the data to your backend
            console.log('Price Calculator Form Submitted:', data);
            console.log('Calculated Price:', totalPrice);
            
            form.reset();
        });
    }

    // ===================================
    // Contact Form
    // ===================================
    function initContactForm() {
        const form = document.getElementById('contact-form');
        if (!form) return;
        
        form.addEventListener('submit', function(e) {
            e.preventDefault();
            
            const formData = new FormData(form);
            const data = Object.fromEntries(formData);
            
            // Show success message
            showNotification('Mesajınız başarıyla gönderildi! En kısa sürede size ulaşacağız.', 'success');
            
            // Here you would typically send the data to your backend
            console.log('Contact Form Submitted:', data);
            
            form.reset();
        });
    }

    // ===================================
    // Notification System
    // ===================================
    window.showNotification = function(message, type = 'success') {
        const notification = document.createElement('div');
        notification.className = `notification notification-${type}`;
        notification.innerHTML = `
            <div class="notification-content">
                <i class="ri-${type === 'success' ? 'check-circle' : 'error-warning'}-line"></i>
                <span>${message}</span>
            </div>
        `;
        
        notification.style.cssText = `
            position: fixed;
            top: 100px;
            right: 20px;
            padding: 16px 24px;
            background-color: ${type === 'success' ? '#10b981' : '#ef4444'};
            color: white;
            border-radius: 12px;
            box-shadow: 0 10px 15px -3px rgba(0, 0, 0, 0.1);
            z-index: 9999;
            animation: slideIn 0.3s ease;
            max-width: 400px;
        `;
        
        document.body.appendChild(notification);
        
        setTimeout(() => {
            notification.style.animation = 'slideOut 0.3s ease';
            setTimeout(() => notification.remove(), 300);
        }, 5000);
    };

    // Add notification animations
    const style = document.createElement('style');
    style.textContent = `
        @keyframes slideIn {
            from {
                transform: translateX(100%);
                opacity: 0;
            }
            to {
                transform: translateX(0);
                opacity: 1;
            }
        }
        @keyframes slideOut {
            from {
                transform: translateX(0);
                opacity: 1;
            }
            to {
                transform: translateX(100%);
                opacity: 0;
            }
        }
        .notification-content {
            display: flex;
            align-items: center;
            gap: 12px;
        }
        .notification-content i {
            font-size: 20px;
        }
    `;
    document.head.appendChild(style);

    // ===================================
    // Stats Counter Animation
    // ===================================
    function initStatsAnimation() {
        const stats = document.querySelectorAll('.text-4xl.font-bold');
        
        const observerOptions = {
            root: null,
            rootMargin: '0px',
            threshold: 0.5
        };
        
        const observer = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    entry.target.style.opacity = '1';
                    entry.target.style.transform = 'scale(1)';
                }
            });
        }, observerOptions);
        
        stats.forEach(stat => {
            stat.style.opacity = '0';
            stat.style.transform = 'scale(0.8)';
            stat.style.transition = 'all 0.6s ease';
            observer.observe(stat);
        });
    }

    // ===================================
    // Mobile Menu Toggle (if needed)
    // ===================================
    function initMobileMenu() {
        const mobileMenuBtn = document.querySelector('.mobile-menu-btn');
        const navMenu = document.querySelector('.nav-menu');
        
        if (!mobileMenuBtn || !navMenu) return;
        
        mobileMenuBtn.addEventListener('click', () => {
            navMenu.classList.toggle('active');
            mobileMenuBtn.classList.toggle('active');
        });
    }

    // ===================================
    // Initialize All Functions
    // ===================================
    function init() {
        initBeforeAfterSliders();
        initNavigationScroll();
        initSmoothScroll();
        initFAQAccordion();
        initPriceCalculator();
        initContactForm();
        initStatsAnimation();
        initMobileMenu();
    }

    // Run on DOM ready
    if (document.readyState === 'loading') {
        document.addEventListener('DOMContentLoaded', init);
    } else {
        init();
    }

})();
