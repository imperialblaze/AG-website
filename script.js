// A simple script to handle the mobile menu toggle and smooth active states
document.addEventListener('DOMContentLoaded', () => {
    const hamburger = document.querySelector('.hamburger');
    const navLinks = document.querySelector('.nav-links');

    // Mobile menu toggle
    hamburger.addEventListener('click', () => {
        if (navLinks.style.display === 'flex') {
            navLinks.style.display = 'none';
        } else {
            navLinks.style.display = 'flex';
            navLinks.style.flexDirection = 'column';
            navLinks.style.position = 'absolute';
            navLinks.style.top = '70px';
            navLinks.style.right = '2rem';
            navLinks.style.background = 'rgba(10, 15, 24, 0.95)';
            navLinks.style.padding = '1rem';
            navLinks.style.borderRadius = '8px';
            navLinks.style.border = '1px solid rgba(255,255,255,0.1)';
        }
    });

    // Reset mobile menu on resize
    window.addEventListener('resize', () => {
        if (window.innerWidth > 768) {
            navLinks.style.display = 'flex';
            navLinks.style.flexDirection = 'row';
            navLinks.style.position = 'static';
            navLinks.style.background = 'transparent';
            navLinks.style.border = 'none';
            navLinks.style.padding = '0';
        } else {
            navLinks.style.display = 'none';
        }
    });
});
