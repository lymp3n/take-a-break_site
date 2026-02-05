/**
 * Main JavaScript file for Take a Break guild landing page
 * Contains all interactive functionality
 */

// Wait for DOM to be fully loaded
document.addEventListener('DOMContentLoaded', function() {
    // Initialize all components
    initVideoPlayer();
    initSmoothScroll();
    initMobileMenu();
    initFAQAccordion();
    initScrollAnimations();
    initThreeScene();
});

/**
 * Initialize local video player with custom controls
 */
function initVideoPlayer() {
    const videoPlayer = document.getElementById('localVideoPlayer');
    const playPauseBtn = document.querySelector('.play-pause-btn');
    const muteUnmuteBtn = document.querySelector('.mute-unmute-btn');
    const volumeSlider = document.getElementById('volumeSlider');
    
    if (!videoPlayer) return;
    
    // Play/Pause button functionality
    if (playPauseBtn) {
        playPauseBtn.addEventListener('click', function() {
            if (videoPlayer.paused) {
                videoPlayer.play();
                this.textContent = '⏸️ Pause';
            } else {
                videoPlayer.pause();
                this.textContent = '▶️ Play';
            }
        });
    }
    
    // Mute/Unmute button functionality
    if (muteUnmuteBtn) {
        muteUnmuteBtn.addEventListener('click', function() {
            videoPlayer.muted = !videoPlayer.muted;
            this.textContent = videoPlayer.muted ? '🔊 Unmute' : '🔇 Mute';
            
            // Update volume slider to reflect mute state
            if (videoPlayer.muted) {
                volumeSlider.value = 0;
            } else {
                volumeSlider.value = videoPlayer.volume;
            }
        });
    }
    
    // Volume slider functionality
    if (volumeSlider) {
        volumeSlider.addEventListener('input', function() {
            videoPlayer.volume = this.value;
            videoPlayer.muted = (this.value == 0);
            
            // Update mute button text
            if (muteUnmuteBtn) {
                muteUnmuteBtn.textContent = videoPlayer.muted ? '🔊 Unmute' : '🔇 Mute';
            }
        });
    }
    
    // Update UI based on video state changes
    videoPlayer.addEventListener('play', function() {
        if (playPauseBtn) {
            playPauseBtn.textContent = '⏸️ Pause';
        }
    });
    
    videoPlayer.addEventListener('pause', function() {
        if (playPauseBtn) {
            playPauseBtn.textContent = '▶️ Play';
        }
    });
    
    videoPlayer.addEventListener('volumechange', function() {
        if (volumeSlider && !videoPlayer.muted) {
            volumeSlider.value = videoPlayer.volume;
        }
    });
    
    // Handle video loading errors
    videoPlayer.addEventListener('error', function(e) {
        console.error('Video loading error:', e);
        const videoWrapper = document.querySelector('.video-wrapper');
        if (videoWrapper) {
            const errorMsg = document.createElement('div');
            errorMsg.className = 'video-error';
            errorMsg.innerHTML = `
                <p style="color: #BF3604; padding: 20px; text-align: center;">
                    <i class="fas fa-exclamation-triangle"></i> 
                    Video failed to load. Please check if the file exists at: assets/videos/tab.mp4
                </p>
            `;
            videoWrapper.appendChild(errorMsg);
        }
    });
}

/**
 * Initialize smooth scrolling for anchor links
 */
function initSmoothScroll() {
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function(e) {
            e.preventDefault();
            
            const targetId = this.getAttribute('href');
            if (targetId === '#') return;
            
            const targetElement = document.querySelector(targetId);
            if (targetElement) {
                // Calculate offset for fixed navigation
                const navHeight = document.querySelector('.main-nav').offsetHeight;
                const targetPosition = targetElement.offsetTop - navHeight;
                
                window.scrollTo({
                    top: targetPosition,
                    behavior: 'smooth'
                });
                
                // Update URL hash without scrolling
                history.pushState(null, null, targetId);
                
                // Close mobile menu if open
                closeMobileMenu();
            }
        });
    });
}

/**
 * Initialize mobile menu toggle
 */
function initMobileMenu() {
    const burger = document.querySelector('.burger');
    const navMenu = document.querySelector('.nav-menu');
    
    if (!burger || !navMenu) return;
    
    burger.addEventListener('click', function() {
        navMenu.classList.toggle('active');
        burger.classList.toggle('active');
        
        // Toggle body scroll when menu is open
        if (navMenu.classList.contains('active')) {
            document.body.style.overflow = 'hidden';
        } else {
            document.body.style.overflow = '';
        }
    });
    
    // Close menu when clicking on a link
    document.querySelectorAll('.nav-menu a').forEach(link => {
        link.addEventListener('click', () => {
            closeMobileMenu();
        });
    });
    
    // Close menu when clicking outside
    document.addEventListener('click', function(e) {
        if (!navMenu.contains(e.target) && !burger.contains(e.target) && navMenu.classList.contains('active')) {
            closeMobileMenu();
        }
    });
}

/**
 * Close mobile menu
 */
function closeMobileMenu() {
    const navMenu = document.querySelector('.nav-menu');
    const burger = document.querySelector('.burger');
    
    if (navMenu && burger) {
        navMenu.classList.remove('active');
        burger.classList.remove('active');
        document.body.style.overflow = '';
    }
}

/**
 * Initialize FAQ accordion functionality
 */
function initFAQAccordion() {
    const faqItems = document.querySelectorAll('.faq-item');
    
    faqItems.forEach(item => {
        const question = item.querySelector('.faq-question');
        
        if (question) {
            question.addEventListener('click', () => {
                // Close all other open items
                faqItems.forEach(otherItem => {
                    if (otherItem !== item && otherItem.classList.contains('active')) {
                        otherItem.classList.remove('active');
                    }
                });
                
                // Toggle current item
                item.classList.toggle('active');
                
                // Animate icon rotation
                const icon = question.querySelector('i');
                if (icon) {
                    if (item.classList.contains('active')) {
                        icon.style.transform = 'rotate(180deg)';
                    } else {
                        icon.style.transform = 'rotate(0deg)';
                    }
                }
            });
        }
    });
}

/**
 * Initialize scroll animations for elements
 */
function initScrollAnimations() {
    const observerOptions = {
        threshold: 0.1,
        rootMargin: '0px 0px -50px 0px'
    };
    
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('animate-in');
                
                // For timeline items, add staggered animation
                if (entry.target.classList.contains('timeline-item')) {
                    const index = Array.from(entry.target.parentElement.children).indexOf(entry.target);
                    entry.target.style.transitionDelay = `${index * 0.1}s`;
                }
                
                // For activity cards, add staggered animation
                if (entry.target.classList.contains('activity-card')) {
                    const index = Array.from(entry.target.parentElement.children).indexOf(entry.target);
                    entry.target.style.transitionDelay = `${index * 0.05}s`;
                }
                
                // For benefit cards, add staggered animation
                if (entry.target.classList.contains('benefit-card')) {
                    const index = Array.from(entry.target.parentElement.children).indexOf(entry.target);
                    entry.target.style.transitionDelay = `${index * 0.1}s`;
                }
                
                // For steps, add staggered animation
                if (entry.target.classList.contains('step')) {
                    const index = Array.from(entry.target.parentElement.children).indexOf(entry.target);
                    entry.target.style.transitionDelay = `${index * 0.15}s`;
                }
            }
        });
    }, observerOptions);
    
    // Observe elements for animation
    const elementsToAnimate = [
        ...document.querySelectorAll('.timeline-item'),
        ...document.querySelectorAll('.activity-card'),
        ...document.querySelectorAll('.benefit-card'),
        ...document.querySelectorAll('.step')
    ];
    
    elementsToAnimate.forEach(el => {
        if (el) observer.observe(el);
    });
    
    // Add animation for section titles
    const sectionTitles = document.querySelectorAll('.section-title');
    const titleObserver = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('animated');
            }
        });
    }, { threshold: 0.5 });
    
    sectionTitles.forEach(title => titleObserver.observe(title));
}

/**
 * Initialize Three.js scene
 */
function initThreeScene() {
    // Check if three-scene.js is loaded and has the initialization function
    if (typeof initThreeJSScene === 'function') {
        initThreeJSScene();
    } else {
        // Fallback: wait for three-scene.js to load
        const checkThreeScene = setInterval(() => {
            if (typeof initThreeJSScene === 'function') {
                initThreeJSScene();
                clearInterval(checkThreeScene);
            }
        }, 100);
        
        // Timeout after 5 seconds
        setTimeout(() => {
            clearInterval(checkThreeScene);
            console.warn('Three.js scene initialization function not found');
        }, 5000);
    }
}

/**
 * Handle window resize events
 */
window.addEventListener('resize', function() {
    // Close mobile menu on larger screens
    if (window.innerWidth > 768) {
        closeMobileMenu();
    }
    
    // Update any responsive elements if needed
    const videoPlayer = document.getElementById('localVideoPlayer');
    if (videoPlayer) {
        // Reset video aspect ratio or other responsive adjustments
    }
});

/**
 * Add CSS for scroll animations if not already in style.css
 */
function addAnimationStyles() {
    if (!document.getElementById('dynamic-animations')) {
        const style = document.createElement('style');
        style.id = 'dynamic-animations';
        style.textContent = `
            .section-title.animated {
                animation: fadeInUp 0.8s ease-out;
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
            
            .video-error {
                background: rgba(191, 54, 4, 0.1);
                border: 1px solid rgba(191, 54, 4, 0.3);
                border-radius: 8px;
                margin-top: 10px;
            }
        `;
        document.head.appendChild(style);
    }
}

// Add animation styles on load
addAnimationStyles();

// Export functions for potential module usage (optional)
if (typeof module !== 'undefined' && module.exports) {
    module.exports = {
        initVideoPlayer,
        initSmoothScroll,
        initMobileMenu,
        initFAQAccordion,
        initScrollAnimations,
        initThreeScene,
        closeMobileMenu
    };
}