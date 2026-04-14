document.addEventListener('DOMContentLoaded', () => {
    const loginTab = document.getElementById('loginTab');
    const registerTab = document.getElementById('registerTab');
    const loginForm = document.getElementById('loginForm');
    const registerForm = document.getElementById('registerForm');

    function switchTab(tab) {
        if (tab === 'login') {
            loginTab.classList.add('active');
            registerTab.classList.remove('active');
            loginForm.classList.add('active');
            registerForm.classList.remove('active');
        } else {
            registerTab.classList.add('active');
            loginTab.classList.remove('active');
            registerForm.classList.add('active');
            loginForm.classList.remove('active');
        }
    }

    loginTab.addEventListener('click', () => switchTab('login'));
    registerTab.addEventListener('click', () => switchTab('register'));

    // --- Backend API Integration ---
    const API_BASE = 'http://localhost:8082/api/auth';

    loginForm.addEventListener('submit', async (e) => {
        e.preventDefault();
        const formData = new FormData(loginForm);
        const email = formData.get('username'); // Maps to the email/username field
        const password = formData.get('password');

        try {
            const response = await fetch(`${API_BASE}/login`, {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({ email, password })
            });
            const data = await response.json();
            
            if (response.ok && data.success) {
                localStorage.setItem('currentUser', JSON.stringify(data));
                localStorage.setItem('token', data.token);
                localStorage.setItem('userEmail', email);       // ← for doubts filtering
                localStorage.setItem('userName', data.name);    // ← for display

                if (data.role === 'ADMIN') {
                    window.location.href = '../admin/dashboard.html';
                } else if (data.name && data.name.toLowerCase() === 'chanikya') {
                    window.location.href = 'dashboard.html';
                } else {
                    window.location.href = 'home.html';
                }
            } else {
                alert('Login failed: ' + data.message);
            }
        } catch (error) {
            console.error('Login error:', error);
            alert('Failed to connect to the backend server. Is it running on port 8082?');
        }
    });

    registerForm.addEventListener('submit', async (e) => {
        e.preventDefault();
        const formData = new FormData(registerForm);
        const name = formData.get('fullName');
        const email = formData.get('email');
        const password = formData.get('password');
        const role = 'STUDENT'; // Defaulting registration to Student

        try {
            const response = await fetch(`${API_BASE}/register`, {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({ name, email, password, role })
            });
            const data = await response.json();

            if (response.ok && data.success) {
                alert('Registration successful! You can now log in.');
                switchTab('login');
                registerForm.reset();
            } else {
                alert('Registration failed: ' + data.message);
            }
        } catch (error) {
            console.error('Registration error:', error);
            alert('Failed to connect to the backend server. Is it running on port 8082?');
        }
    });
});
