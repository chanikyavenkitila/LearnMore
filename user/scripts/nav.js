// Dynamic Navigation Active State
document.addEventListener('DOMContentLoaded', () => {
    const currentPage = window.location.pathname.split('/').pop() || 'home.html';
    const navLinks = document.querySelectorAll('.nav-item');

    navLinks.forEach(link => {
        // Remove all active classes first
        link.classList.remove('active');

        // Get the href of the link
        const href = link.getAttribute('href');

        // Check if this link matches the current page
        if (href === currentPage ||
            (currentPage === '' && href === 'home.html') ||
            (currentPage === 'index.html' && href === 'home.html')) {
            link.classList.add('active');
        }
    });
});
