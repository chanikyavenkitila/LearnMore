document.addEventListener('DOMContentLoaded', () => {
    // Check if already logged in
    // Check if already logged in - Removed auto-redirect
    const isLoggedIn = localStorage.getItem('adminLoggedIn');
    // if (isLoggedIn === 'true') {
    //     window.location.href = 'dashboard.html';
    //     return;
    // }

    const loginForm = document.getElementById('loginForm');
    const emailInput = document.getElementById('email');
    const passwordInput = document.getElementById('password');

    loginForm.addEventListener('submit', (e) => {
        e.preventDefault();

        const email = emailInput.value.trim();
        const password = passwordInput.value.trim();

        if (!email || !password) {
            showToast('Please fill in all fields', 'info');
            return;
        }

        // Use login function from admin-utils.js
        login(email, password);
    });

    // Toggle Password Visibility
    const togglePassword = document.getElementById('togglePassword');
    if (togglePassword) {
        togglePassword.addEventListener('click', function () {
            const type = passwordInput.getAttribute('type') === 'password' ? 'text' : 'password';
            passwordInput.setAttribute('type', type);

            // Toggle icon
            this.classList.toggle('bx-show');
            this.classList.toggle('bx-hide');
        });
    }
});
