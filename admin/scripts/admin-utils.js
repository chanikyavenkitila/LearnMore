/**
 * Admin Panel Utilities
 * Handles Auth, Theme, Toasts
 */

// Constants
const ADMIN_CREDENTIALS = {
    email: 'admin@learnmore.com',
    password: 'admin123'
};

// Check Authentication
function checkAuth() {
    // Disabled: Handled natively by Spring Security
}

// Login Function
function login(email, password) {
    // Disabled: Handled natively by Spring Security
}

// Logout Function
function logout() {
    // Disabled: Handled natively by Spring Security
}

// Toast Notification
function showToast(message, type = 'info') {
    // Create toast container if needed
    let container = document.querySelector('.toast-container');
    if (!container) {
        container = document.createElement('div');
        container.className = 'toast-container';
        // Basic styles for container handled in CSS or inline here
        container.style.position = 'fixed';
        container.style.bottom = '20px';
        container.style.right = '20px';
        container.style.display = 'flex';
        container.style.flexDirection = 'column';
        container.style.gap = '10px';
        container.style.zIndex = '10000';
        document.body.appendChild(container);
    }

    const toast = document.createElement('div');
    toast.className = `toast-notification ${type}`;

    // Set color based on type directly if CSS class isn't enough (though main.css handles .toast-notification)
    // We reuse main.css classes if available, otherwise fallback

    let icon = '';
    if (type === 'success') icon = '✓';
    if (type === 'error') icon = '✕';
    if (type === 'info') icon = 'ℹ';

    toast.innerHTML = `
        <span class="toast-icon">${icon}</span>
        <span class="toast-message">${message}</span>
    `;

    container.appendChild(toast);

    // Auto remove
    setTimeout(() => {
        toast.style.opacity = '0';
        toast.style.transform = 'translateX(100%)';
        setTimeout(() => toast.remove(), 300);
    }, 3000);
}

// Dark Mode Toggle
function toggleTheme() {
    const html = document.documentElement;
    const isDark = html.getAttribute('data-theme') !== 'light';

    if (isDark) {
        html.setAttribute('data-theme', 'light');
        localStorage.setItem('theme', 'light');
    } else {
        html.removeAttribute('data-theme');
        localStorage.setItem('theme', 'dark');
    }
}

// Initialize Theme
function initTheme() {
    const savedTheme = localStorage.getItem('theme');
    if (savedTheme === 'light') {
        document.documentElement.setAttribute('data-theme', 'light');
    } else {
        document.documentElement.removeAttribute('data-theme');
    }
}

// Load Admin Profile
function loadAdminProfile() {
    const profile = JSON.parse(localStorage.getItem('adminProfile') || '{}');
    const name = profile.name || 'Administrator';
    const initials = profile.initials || 'AD';

    // Update all instances of admin name and avatar
    const nameElements = document.querySelectorAll('.admin-name');
    nameElements.forEach(el => el.textContent = name);

    const avatarElements = document.querySelectorAll('.avatar');
    avatarElements.forEach(el => el.textContent = initials);
}

// Run init on load
document.addEventListener('DOMContentLoaded', () => {
    initTheme();
    loadAdminProfile();

    // Attach logout listener if button exists
    const logoutBtn = document.getElementById('logoutBtn');
    if (logoutBtn) {
        logoutBtn.addEventListener('click', (e) => {
            e.preventDefault();
            logout();
        });
    }
});
