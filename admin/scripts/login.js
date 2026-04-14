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

    // Handle login submission via JS instead of native form submit
    loginForm.addEventListener('submit', async (e) => {
        e.preventDefault();
        const email = emailInput.value;
        const password = passwordInput.value;

        try {
            const response = await fetch('http://localhost:8082/api/auth/login', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({ email, password })
            });
            const data = await response.json();
            
            if (response.ok && data.success) {
                if (data.role === 'ADMIN') {
                    alert('Admin Login successful!');
                    localStorage.setItem('adminLoggedIn', 'true');
                    localStorage.setItem('adminUser', JSON.stringify(data));
                    localStorage.setItem('token', data.token); // Store JWT token for API auth later
                    window.location.href = 'dashboard.html';
                } else {
                    alert('Access Denied: You are not an administrator.');
                }
            } else {
                alert('Login failed: ' + data.message);
            }
        } catch (error) {
            console.error('Login error:', error);
            alert('Failed to connect to the backend server. Make sure the Spring Boot application is running.');
        }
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
