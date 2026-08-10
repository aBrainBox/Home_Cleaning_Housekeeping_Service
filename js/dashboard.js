document.addEventListener('DOMContentLoaded', () => {
    // Dashboard Tab Switcher
    const navLinks = document.querySelectorAll('.dashboard-nav-link');
    const tabPanels = document.querySelectorAll('.dashboard-tab');

    navLinks.forEach(link => {
        link.addEventListener('click', (e) => {
            e.preventDefault();
            const targetId = link.getAttribute('data-target');
            
            // Remove active classes
            navLinks.forEach(l => {
                l.classList.remove('bg-teal-50', 'text-teal-700', 'dark:bg-teal-900/30', 'dark:text-teal-400');
                l.classList.add('text-slate-600', 'hover:bg-slate-50', 'dark:text-slate-400', 'dark:hover:bg-slate-800/50');
            });
            
            // Hide all tabs
            tabPanels.forEach(panel => {
                panel.classList.add('hidden');
            });
            
            // Set active class
            link.classList.remove('text-slate-600', 'hover:bg-slate-50', 'dark:text-slate-400', 'dark:hover:bg-slate-800/50');
            link.classList.add('bg-teal-50', 'text-teal-700', 'dark:bg-teal-900/30', 'dark:text-teal-400');
            
            // Show target tab
            const targetTab = document.getElementById(targetId);
            if (targetTab) {
                targetTab.classList.remove('hidden');
            }
            
            // Close mobile sidebar if open
            const sidebar = document.getElementById('dashboard-sidebar');
            if (window.innerWidth < 1024 && sidebar && !sidebar.classList.contains('-translate-x-full')) {
                sidebar.classList.add('-translate-x-full');
            }
        });
    });
    
    // Mobile Sidebar Toggle
    const mobileSidebarToggle = document.getElementById('mobile-sidebar-toggle');
    const closeSidebarBtn = document.getElementById('close-sidebar-btn');
    const dashboardSidebar = document.getElementById('dashboard-sidebar');
    
    if (mobileSidebarToggle && dashboardSidebar) {
        mobileSidebarToggle.addEventListener('click', () => {
            dashboardSidebar.classList.remove('-translate-x-full');
        });
    }
    
    if (closeSidebarBtn && dashboardSidebar) {
        closeSidebarBtn.addEventListener('click', () => {
            dashboardSidebar.classList.add('-translate-x-full');
        });
    }

    // Live Tracker Simulator
    const simulateBtn = document.getElementById('simulate-tracker-btn');
    const trackerSteps = document.querySelectorAll('.tracker-step');
    let currentStep = 0;
    
    if (simulateBtn && trackerSteps.length > 0) {
        simulateBtn.addEventListener('click', () => {
            // Reset
            trackerSteps.forEach(step => {
                const icon = step.querySelector('.step-icon');
                const line = step.querySelector('.step-line');
                const title = step.querySelector('h4');
                const subtitle = step.querySelector('p');
                
                icon.classList.remove('bg-teal-600', 'text-white', 'border-teal-600');
                icon.classList.add('bg-white', 'dark:bg-slate-800', 'text-slate-400', 'border-slate-200', 'dark:border-slate-700');
                if (line) line.classList.remove('bg-teal-500');
                
                title.classList.remove('text-teal-700', 'dark:text-teal-400');
                title.classList.add('text-slate-800', 'dark:text-slate-200');
            });
            
            currentStep = 0;
            
            // Play simulation
            const interval = setInterval(() => {
                if (currentStep >= trackerSteps.length) {
                    clearInterval(interval);
                    return;
                }
                
                const step = trackerSteps[currentStep];
                const icon = step.querySelector('.step-icon');
                const line = step.querySelector('.step-line');
                const title = step.querySelector('h4');
                
                icon.classList.remove('bg-white', 'dark:bg-slate-800', 'text-slate-400', 'border-slate-200', 'dark:border-slate-700');
                icon.classList.add('bg-teal-600', 'text-white', 'border-teal-600');
                
                title.classList.remove('text-slate-800', 'dark:text-slate-200');
                title.classList.add('text-teal-700', 'dark:text-teal-400');
                
                // Active previous line
                if (currentStep > 0) {
                    const prevStep = trackerSteps[currentStep - 1];
                    const prevLine = prevStep.querySelector('.step-line');
                    if (prevLine) prevLine.classList.add('bg-teal-500');
                }
                
                // Add pulse to current if not last
                if (currentStep < trackerSteps.length - 1) {
                    icon.innerHTML += '<div class="pulse-ring absolute inset-0"></div>';
                }
                
                // Remove pulse from prev
                if (currentStep > 0) {
                    const prevIcon = trackerSteps[currentStep - 1].querySelector('.step-icon');
                    const pulse = prevIcon.querySelector('.pulse-ring');
                    if (pulse) pulse.remove();
                }
                
                currentStep++;
            }, 1500);
        });
    }
});
