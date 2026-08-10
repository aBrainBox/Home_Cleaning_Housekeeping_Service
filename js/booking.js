document.addEventListener('DOMContentLoaded', () => {
    // Simplified booking modal logic
    const bookingModal = document.getElementById('booking-modal');
    const openBookingBtns = document.querySelectorAll('.open-booking-modal');
    const closeBookingBtn = document.getElementById('close-booking-modal');

    if (bookingModal) {
        openBookingBtns.forEach(btn => {
            btn.addEventListener('click', (e) => {
                e.preventDefault();
                bookingModal.classList.remove('hidden');
                document.body.style.overflow = 'hidden';
            });
        });

        if (closeBookingBtn) {
            closeBookingBtn.addEventListener('click', () => {
                bookingModal.classList.add('hidden');
                document.body.style.overflow = '';
            });
        }
        
        // Close on outside click
        bookingModal.addEventListener('click', (e) => {
            if (e.target === bookingModal) {
                bookingModal.classList.add('hidden');
                document.body.style.overflow = '';
            }
        });
    }
    
    // Interactive Pricing Toggle
    const billingToggle = document.getElementById('billing-toggle');
    const priceElements = document.querySelectorAll('.plan-price');
    
    if (billingToggle) {
        billingToggle.addEventListener('change', (e) => {
            const isRecurring = e.target.checked;
            priceElements.forEach(el => {
                const basePrice = parseInt(el.getAttribute('data-base-price'));
                if (isRecurring) {
                    el.textContent = `$${Math.round(basePrice * 0.8)}`; // 20% discount
                } else {
                    el.textContent = `$${basePrice}`;
                }
            });
            
            // Toggle label styling
            const labels = billingToggle.parentElement.querySelectorAll('span');
            if (labels.length >= 2) {
                if (isRecurring) {
                    labels[0].classList.replace('text-teal-600', 'text-slate-500');
                    labels[0].classList.remove('font-semibold');
                    labels[1].classList.replace('text-slate-500', 'text-teal-600');
                    labels[1].classList.add('font-semibold');
                } else {
                    labels[1].classList.replace('text-teal-600', 'text-slate-500');
                    labels[1].classList.remove('font-semibold');
                    labels[0].classList.replace('text-slate-500', 'text-teal-600');
                    labels[0].classList.add('font-semibold');
                }
            }
        });
    }
});
