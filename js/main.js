document.addEventListener('DOMContentLoaded', () => {
    // Theme toggler
    const themeToggleBtns = document.querySelectorAll('#theme-toggle, .theme-toggle');
    const themeIconsLight = document.querySelectorAll('#theme-icon-light, .theme-icon-light');
    const themeIconsDark = document.querySelectorAll('#theme-icon-dark, .theme-icon-dark');
    
    // Check for saved theme preference or use system preference
    if (localStorage.getItem('color-theme') === 'dark' || (!('color-theme' in localStorage) && window.matchMedia('(prefers-color-scheme: dark)').matches)) {
        document.documentElement.classList.add('dark');
        themeIconsDark.forEach(icon => icon.classList.remove('hidden'));
        themeIconsLight.forEach(icon => icon.classList.add('hidden'));
    } else {
        document.documentElement.classList.remove('dark');
        themeIconsDark.forEach(icon => icon.classList.add('hidden'));
        themeIconsLight.forEach(icon => icon.classList.remove('hidden'));
    }

    themeToggleBtns.forEach(btn => {
        btn.addEventListener('click', function() {
            themeIconsDark.forEach(icon => icon.classList.toggle('hidden'));
            themeIconsLight.forEach(icon => icon.classList.toggle('hidden'));
            
            if (document.documentElement.classList.contains('dark')) {
                document.documentElement.classList.remove('dark');
                localStorage.setItem('color-theme', 'light');
            } else {
                document.documentElement.classList.add('dark');
                localStorage.setItem('color-theme', 'dark');
            }
        });
    });

    // RTL toggler
    const rtlToggleBtns = document.querySelectorAll('#rtl-toggle, .rtl-toggle');
    
    // Check for saved RTL preference
    if (localStorage.getItem('dir-preference') === 'rtl') {
        document.documentElement.setAttribute('dir', 'rtl');
    } else {
        document.documentElement.setAttribute('dir', 'ltr');
    }

    rtlToggleBtns.forEach(btn => {
        btn.addEventListener('click', function() {
            if (document.documentElement.getAttribute('dir') === 'rtl') {
                document.documentElement.setAttribute('dir', 'ltr');
                localStorage.setItem('dir-preference', 'ltr');
            } else {
                document.documentElement.setAttribute('dir', 'rtl');
                localStorage.setItem('dir-preference', 'rtl');
            }
        });
    });

    // Mobile Menu Toggle
    const mobileMenuBtn = document.getElementById('mobile-menu-btn');
    const mobileMenu = document.getElementById('mobile-menu');
    const menuIconOpen = document.getElementById('menu-icon-open');
    const menuIconClose = document.getElementById('menu-icon-close');

    if (mobileMenuBtn && mobileMenu) {
        mobileMenuBtn.addEventListener('click', () => {
            mobileMenu.classList.toggle('hidden');
            if (menuIconOpen) menuIconOpen.classList.toggle('hidden');
            if (menuIconClose) menuIconClose.classList.toggle('hidden');
        });
    }

    // Header Scroll Effect
    const header = document.querySelector('header');
    if (header) {
        window.addEventListener('scroll', () => {
            if (window.scrollY > 20) {
                header.classList.add('scrolled', 'glass');
            } else {
                header.classList.remove('scrolled', 'glass');
            }
        });
    }

    // Scroll Reveal Animation
    const reveals = document.querySelectorAll('.reveal');
    const revealOnScroll = () => {
        const windowHeight = window.innerHeight;
        const elementVisible = 100;
        
        reveals.forEach(reveal => {
            const elementTop = reveal.getBoundingClientRect().top;
            if (elementTop < windowHeight - elementVisible) {
                reveal.classList.add('active');
            }
        });
    };
    
    window.addEventListener('scroll', revealOnScroll);
    revealOnScroll(); // Trigger once on load

    // Before/After Slider Logic
    const sliderContainer = document.querySelector('.slider-container');
    if (sliderContainer) {
        const sliderHandle = sliderContainer.querySelector('.slider-handle');
        const sliderImageAfter = sliderContainer.querySelector('.slider-image-after');
        let isDragging = false;
        
        const moveSlider = (e) => {
            if (!isDragging) return;
            let rect = sliderContainer.getBoundingClientRect();
            let x = (e.clientX || e.touches?.[0].clientX) - rect.left;
            let percentage = (x / rect.width) * 100;
            
            if (percentage < 0) percentage = 0;
            if (percentage > 100) percentage = 100;
            
            sliderHandle.style.left = `${percentage}%`;
            sliderImageAfter.style.clipPath = `polygon(${percentage}% 0, 100% 0, 100% 100%, ${percentage}% 100%)`;
        };
        
        sliderHandle.addEventListener('mousedown', () => isDragging = true);
        window.addEventListener('mouseup', () => isDragging = false);
        window.addEventListener('mousemove', moveSlider);
        
        sliderHandle.addEventListener('touchstart', () => isDragging = true, {passive: true});
        window.addEventListener('touchend', () => isDragging = false);
        window.addEventListener('touchmove', moveSlider, {passive: true});
    }

    // Back to Top Button Logic
    const backToTopBtn = document.getElementById('backToTopBtn');
    if (backToTopBtn) {
        window.addEventListener('scroll', () => {
            if (window.scrollY > 300) {
                backToTopBtn.classList.remove('opacity-0', 'translate-y-10', 'pointer-events-none');
                backToTopBtn.classList.add('opacity-100', 'translate-y-0');
            } else {
                backToTopBtn.classList.add('opacity-0', 'translate-y-10', 'pointer-events-none');
                backToTopBtn.classList.remove('opacity-100', 'translate-y-0');
            }
        });
        backToTopBtn.addEventListener('click', () => {
            window.scrollTo({ top: 0, behavior: 'smooth' });
        });
    }

    // Services Filter Logic
    const filterBtns = document.querySelectorAll('.filter-btn');
    const serviceCards = document.querySelectorAll('.service-card');

    if (filterBtns.length > 0 && serviceCards.length > 0) {
        filterBtns.forEach(btn => {
            btn.addEventListener('click', () => {
                // Remove active classes
                filterBtns.forEach(b => {
                    b.classList.remove('bg-white', 'dark:bg-slate-900', 'text-teal-600', 'dark:text-teal-400', 'font-bold', 'shadow-sm', 'active-filter');
                    b.classList.add('text-slate-700', 'dark:text-slate-300', 'hover:bg-white/50', 'dark:hover:bg-slate-700', 'font-medium');
                });
                
                // Add active classes to clicked btn
                btn.classList.add('bg-white', 'dark:bg-slate-900', 'text-teal-600', 'dark:text-teal-400', 'font-bold', 'shadow-sm', 'active-filter');
                btn.classList.remove('text-slate-700', 'dark:text-slate-300', 'hover:bg-white/50', 'dark:hover:bg-slate-700', 'font-medium');

                const filterValue = btn.getAttribute('data-filter');

                serviceCards.forEach(card => {
                    if (filterValue === 'all' || card.getAttribute('data-category') === filterValue) {
                        card.style.display = 'flex';
                    } else {
                        card.style.display = 'none';
                    }
                });
            });
        });
    }
});
