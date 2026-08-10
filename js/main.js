document.addEventListener('DOMContentLoaded', () => {
    // Theme toggler
    const themeToggleBtn = document.getElementById('theme-toggle');
    const themeIconLight = document.getElementById('theme-icon-light');
    const themeIconDark = document.getElementById('theme-icon-dark');
    
    // Check for saved theme preference or use system preference
    if (localStorage.getItem('color-theme') === 'dark' || (!('color-theme' in localStorage) && window.matchMedia('(prefers-color-scheme: dark)').matches)) {
        document.documentElement.classList.add('dark');
        if (themeIconDark) themeIconDark.classList.remove('hidden');
        if (themeIconLight) themeIconLight.classList.add('hidden');
    } else {
        document.documentElement.classList.remove('dark');
        if (themeIconDark) themeIconDark.classList.add('hidden');
        if (themeIconLight) themeIconLight.classList.remove('hidden');
    }

    if (themeToggleBtn) {
        themeToggleBtn.addEventListener('click', function() {
            if (themeIconDark) themeIconDark.classList.toggle('hidden');
            if (themeIconLight) themeIconLight.classList.toggle('hidden');
            
            if (document.documentElement.classList.contains('dark')) {
                document.documentElement.classList.remove('dark');
                localStorage.setItem('color-theme', 'light');
            } else {
                document.documentElement.classList.add('dark');
                localStorage.setItem('color-theme', 'dark');
            }
        });
    }

    // RTL toggler
    const rtlToggleBtn = document.getElementById('rtl-toggle');
    
    // Check for saved RTL preference
    if (localStorage.getItem('dir-preference') === 'rtl') {
        document.documentElement.setAttribute('dir', 'rtl');
    } else {
        document.documentElement.setAttribute('dir', 'ltr');
    }

    if (rtlToggleBtn) {
        rtlToggleBtn.addEventListener('click', function() {
            if (document.documentElement.getAttribute('dir') === 'rtl') {
                document.documentElement.setAttribute('dir', 'ltr');
                localStorage.setItem('dir-preference', 'ltr');
            } else {
                document.documentElement.setAttribute('dir', 'rtl');
                localStorage.setItem('dir-preference', 'rtl');
            }
        });
    }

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
});
