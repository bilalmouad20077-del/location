document.addEventListener('DOMContentLoaded', () => {
    
    // Navbar Sticky Behavior
    const navbar = document.getElementById('navbar');
    
    window.addEventListener('scroll', () => {
        if (window.scrollY > 50) {
            navbar.classList.add('scrolled');
        } else {
            navbar.classList.remove('scrolled');
        }
    });

    // Mobile Menu Toggle
    const menuToggle = document.getElementById('menu-toggle');
    const navLinks = document.getElementById('nav-links');
    const menuIcon = menuToggle.querySelector('i');

    menuToggle.addEventListener('click', () => {
        navLinks.classList.toggle('active');
        
        // Toggle icon between menu and close
        if (navLinks.classList.contains('active')) {
            menuIcon.classList.remove('ri-menu-line');
            menuIcon.classList.add('ri-close-line');
        } else {
            menuIcon.classList.remove('ri-close-line');
            menuIcon.classList.add('ri-menu-line');
        }
    });

    // Close mobile menu when a link is clicked
    const links = document.querySelectorAll('.nav-links a');
    links.forEach(link => {
        link.addEventListener('click', () => {
            navLinks.classList.remove('active');
            menuIcon.classList.remove('ri-close-line');
            menuIcon.classList.add('ri-menu-line');
            
            // Highlight active link
            links.forEach(l => l.classList.remove('active'));
            link.classList.add('active');
        });
    });

    // Car Filter Functionality
    const filterBtns = document.querySelectorAll('.filter-btn');
    const carCards = document.querySelectorAll('.car-card');

    filterBtns.forEach(btn => {
        btn.addEventListener('click', () => {
            // Remove active class from all buttons
            filterBtns.forEach(b => b.classList.remove('active'));
            // Add active class to clicked button
            btn.classList.add('active');

            const filterValue = btn.getAttribute('data-filter');

            carCards.forEach(card => {
                if (filterValue === 'all' || card.getAttribute('data-category') === filterValue) {
                    card.style.display = 'block';
                    // Optional: add a slight animation when filtering
                    card.style.animation = 'fadeIn 0.5s ease forwards';
                } else {
                    card.style.display = 'none';
                }
            });
        });
    });

    // Form Validation for Booking Forms
    const heroSearchForm = document.getElementById('hero-search-form');
    if (heroSearchForm) {
        heroSearchForm.addEventListener('submit', (e) => {
            e.preventDefault();
            const location = document.getElementById('pickup-location').value;
            const pickupDate = document.getElementById('pickup-date').value;
            const returnDate = document.getElementById('return-date').value;

            if (location && pickupDate && returnDate) {
                // Scroll to booking section and populate fields as a mock interaction
                document.getElementById('booking').scrollIntoView({ behavior: 'smooth' });
                document.getElementById('pickup-loc-form').value = location;
                document.getElementById('pickup-date-form').value = pickupDate;
                document.getElementById('return-date-form').value = returnDate;
            }
        });
    }

    const mainBookingForm = document.getElementById('main-booking-form');
    if (mainBookingForm) {
        mainBookingForm.addEventListener('submit', (e) => {
            e.preventDefault();
            
            // Basic validation
            const name = document.getElementById('name').value;
            const email = document.getElementById('email').value;
            const car = document.getElementById('car-select').value;
            
            if (name && email && car) {
                // Simulate successful booking
                const submitBtn = mainBookingForm.querySelector('.submit-btn');
                const originalText = submitBtn.innerText;
                
                submitBtn.innerText = 'Reservation Confirmed!';
                submitBtn.style.backgroundColor = '#10B981'; // Success Green
                submitBtn.style.color = '#fff';
                
                setTimeout(() => {
                    submitBtn.innerText = originalText;
                    submitBtn.style.backgroundColor = ''; // Reset to CSS default
                    mainBookingForm.reset();
                }, 3000);
            }
        });
    }

    // Set minimum dates for date inputs to today
    const dateInputs = document.querySelectorAll('input[type="date"]');
    const today = new Date().toISOString().split('T')[0];
    dateInputs.forEach(input => {
        input.setAttribute('min', today);
    });

});

// Add simple CSS animation dynamically
const style = document.createElement('style');
style.innerHTML = `
    @keyframes fadeIn {
        from { opacity: 0; transform: translateY(10px); }
        to { opacity: 1; transform: translateY(0); }
    }
`;
document.head.appendChild(style);
