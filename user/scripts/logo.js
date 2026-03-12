// Script to replace all text logos with image logos across all pages
document.addEventListener('DOMContentLoaded', () => {
    const navBrand = document.querySelector('.nav-brand');
    if (navBrand && navBrand.textContent.trim() === 'LearnMore') {
        navBrand.innerHTML = '<img src="images/logo.png" alt="LearnMore" style="height: 45px;">';
        navBrand.classList.remove('gradient-text');
    }
});
