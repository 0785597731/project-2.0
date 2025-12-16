// script.js - Custom JavaScript for Lyon Dynasty Website

// 1. Initialize Smooth Scrolling (using the smooth-scroll library)
document.addEventListener('DOMContentLoaded', function () {
    // Ensure the library is loaded; if not, fall back to basic scrolling
    if (typeof SmoothScroll !== 'undefined') {
        var scroll = new SmoothScroll('a[href*="#"]', {
            speed: 800,  // Animation speed in ms
            offset: 70   // Offset for fixed navbar
        });
    } else {
        console.warn('SmoothScroll library not loaded. Using basic scrolling.');
        // Fallback: Basic smooth scroll for anchor links
        document.querySelectorAll('a[href*="#"]').forEach(anchor => {
            anchor.addEventListener('click', function (e) {
                e.preventDefault();
                const target = document.querySelector(this.getAttribute('href'));
                if (target) {
                    target.scrollIntoView({ behavior: 'smooth', block: 'start' });
                }
            });
        });
    }
});

// 2. Handle Newsletter Form Submission
document.addEventListener('DOMContentLoaded', function () {
    const newsletterForm = document.querySelector('#footer .form-control'); // Target the email input in footer
    const subscribeBtn = document.querySelector('#footer .btn-primary'); // Target the subscribe button

    if (newsletterForm && subscribeBtn) {
        subscribeBtn.addEventListener('click', function (e) {
            e.preventDefault(); // Prevent default form submission
            const email = newsletterForm.value.trim();

            if (email === '') {
                alert('Please enter a valid email address.');
                return;
            }

            // Basic email validation (simple regex)
            const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
            if (!emailRegex.test(email)) {
                alert('Please enter a valid email address.');
                return;
            }

            // Simulate submission (replace with real API call later, e.g., fetch to a server)
            alert(`Thank you for subscribing! We'll send updates to ${email}.`);
            newsletterForm.value = ''; // Clear the input
        });
    }
});

// 3. Add Functionality to "All Services" Button
document.addEventListener('DOMContentLoaded', function () {
    const allServicesBtn = document.querySelector('#services .btn-primary'); // Target the button in services section

    if (allServicesBtn) {
        allServicesBtn.addEventListener('click', function () {
            // Example: Show a simple modal or alert (using Bootstrap modal for better UX)
            // For now, we'll use an alert; replace with a real modal if you add one to HTML
            alert('Here are all our services: Grow Knowledge, Online Branding, Animated Ads. Contact us for more details!');

            // Advanced: If you add a Bootstrap modal, uncomment and customize:
            // var myModal = new bootstrap.Modal(document.getElementById('servicesModal'));
            // myModal.show();
        });
    }
});

// 4. Optional: Add Keyboard Accessibility and Basic Analytics
document.addEventListener('DOMContentLoaded', function () {
    // Ensure focus management for accessibility (e.g., after smooth scroll)
    document.querySelectorAll('a[href*="#"]').forEach(link => {
        link.addEventListener('click', function () {
            const target = document.querySelector(this.getAttribute('href'));
            if (target) {
                setTimeout(() => target.focus(), 800); // Focus after scroll animation
            }
        });
    });

    // Basic console log for debugging (remove in production)
    console.log('Lyon Dynasty JS loaded successfully.');
});