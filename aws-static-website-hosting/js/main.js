// This file contains JavaScript code for interactivity on theaws-static-website-hosting website.

document.addEventListener('DOMContentLoaded', function() {
    // Smooth scrolling only for true in-page anchors (hrefs that start with '#')
    const navLinks = document.querySelectorAll('nav a');
    navLinks.forEach(link => {
        link.addEventListener('click', function(e) {
            const href = link.getAttribute('href');
            // Only intercept links that are plain in-page anchors like "#section"
            if (href && href.startsWith('#') && !e.metaKey && !e.ctrlKey && e.button === 0) {
                e.preventDefault();
                const targetElement = document.querySelector(href);
                if (targetElement) targetElement.scrollIntoView({ behavior: 'smooth' });
            }
            // Links to other pages (e.g. "places.html") will navigate normally.
        });
    });

    // Optional UI example: alert button if present
    const alertButton = document.getElementById('alertButton');
    if (alertButton) {
        alertButton.addEventListener('click', function() {
            alert('Welcome to Pune City Guide!');
        });
    }
});