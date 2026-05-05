// ======================
// NADINHO PORTFOLIO - SCRIPT.JS
// ======================

document.addEventListener('DOMContentLoaded', () => {

    // ============== MOBILE MENU ==============
    const mobileMenu = document.getElementById('mobileMenu');
    const menuButton = document.querySelector('button[onclick="toggleMobileMenu()"]');

    window.toggleMobileMenu = function() {
        mobileMenu.classList.toggle('hidden');
        
        // Change icon between bars and times
        const icon = menuButton.querySelector('i');
        if (icon.classList.contains('fa-bars')) {
            icon.classList.remove('fa-bars');
            icon.classList.add('fa-times');
        } else {
            icon.classList.remove('fa-times');
            icon.classList.add('fa-bars');
        }
    };

    // Close mobile menu when clicking on a link
    const mobileLinks = mobileMenu.querySelectorAll('a');
    mobileLinks.forEach(link => {
        link.addEventListener('click', () => {
            mobileMenu.classList.add('hidden');
            const icon = menuButton.querySelector('i');
            icon.classList.remove('fa-times');
            icon.classList.add('fa-bars');
        });
    });

    // ============== SMOOTH SCROLLING ==============
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function(e) {
            const targetId = this.getAttribute('href');
            
            if (targetId === '#') return;
            
            e.preventDefault();
            
            const targetElement = document.querySelector(targetId);
            
            if (targetElement) {
                const headerOffset = 80;
                const elementPosition = targetElement.getBoundingClientRect().top;
                const offsetPosition = elementPosition + window.scrollY - headerOffset;

                window.scrollTo({
                    top: offsetPosition,
                    behavior: 'smooth'
                });
            }
        });
    });

    // ============== ACTIVE NAV LINK ==============
    const navLinks = document.querySelectorAll('header a[href^="#"]');
    const sections = document.querySelectorAll('section[id]');

    function updateActiveLink() {
        let current = '';
        
        sections.forEach(section => {
            const sectionTop = section.offsetTop;
            if (scrollY >= sectionTop - 150) {
                current = section.getAttribute('id');
            }
        });

        navLinks.forEach(link => {
            link.classList.remove('text-violet-400');
            if (link.getAttribute('href') === `#${current}`) {
                link.classList.add('text-violet-400');
            }
        });
    }

    window.addEventListener('scroll', updateActiveLink);

    // ============== SCROLL ANIMATIONS (Fade In) ==============
    const fadeElements = document.querySelectorAll('.fade-in');

    function checkFadeIn() {
        fadeElements.forEach(el => {
            const rect = el.getBoundingClientRect();
            if (rect.top <= window.innerHeight * 0.85) {
                el.classList.add('visible');
            }
        });
    }

    window.addEventListener('scroll', checkFadeIn);
    // Initial check
    setTimeout(checkFadeIn, 500);

    // ============== BACK TO TOP BUTTON ==============
    const backToTopBtn = document.createElement('button');
    backToTopBtn.innerHTML = '<i class="fas fa-arrow-up"></i>';
    backToTopBtn.className = 'fixed bottom-8 right-8 w-12 h-12 bg-violet-600 hover:bg-violet-700 text-white rounded-2xl shadow-lg flex items-center justify-center text-xl transition-all duration-300 opacity-0 pointer-events-none z-50';
    document.body.appendChild(backToTopBtn);

    window.addEventListener('scroll', () => {
        if (window.scrollY > 500) {
            backToTopBtn.classList.remove('opacity-0', 'pointer-events-none');
            backToTopBtn.classList.add('opacity-100');
        } else {
            backToTopBtn.classList.add('opacity-0', 'pointer-events-none');
        }
    });

    backToTopBtn.addEventListener('click', () => {
        window.scrollTo({
            top: 0,
            behavior: 'smooth'
        });
    });

    // ============== CONTACT FORM HANDLING ==============
    const contactForm = document.getElementById('contactForm');
    
    if (contactForm) {
        contactForm.addEventListener('submit', function(e) {
            e.preventDefault();
            
            const name = document.getElementById('name').value;
            const email = document.getElementById('email').value;
            const message = document.getElementById('message').value;
            
            if (name && email && message) {
                // Show success message
                const successMsg = document.createElement('div');
                successMsg.className = 'mt-6 p-4 bg-emerald-900/50 border border-emerald-500 text-emerald-400 rounded-2xl text-center';
                successMsg.textContent = "Thank you! I'll get back to you soon 🚀";
                
                contactForm.appendChild(successMsg);
                
                // Reset form
                contactForm.reset();
                
                // Remove message after 5 seconds
                setTimeout(() => {
                    successMsg.remove();
                }, 5000);
            }
        });
    }

    // ============== KEYBOARD SHORTCUT (Optional) ==============
    document.addEventListener('keydown', (e) => {
        if (e.key === '/' && document.activeElement.tagName !== "INPUT" && document.activeElement.tagName !== "TEXTAREA") {
            e.preventDefault();
            const hero = document.querySelector('#about');
            if (hero) hero.scrollIntoView({ behavior: 'smooth' });
        }
    });

    console.log('%c✅ Nadinho Portfolio Loaded Successfully!', 'color: #a5b4fc; font-size: 14px; font-weight: 600;');
});