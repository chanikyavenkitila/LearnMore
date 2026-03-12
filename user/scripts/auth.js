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

    // Form Submissions
    const forms = document.querySelectorAll('form');
    forms.forEach(form => {
        form.addEventListener('submit', (e) => {
            e.preventDefault();
            // Simulate login/register success
            const btn = form.querySelector('button[type="submit"]');
            const originalText = btn.textContent;

            btn.textContent = 'Processing...';
            btn.disabled = true;

            setTimeout(() => {
                // Show success popup
                showPopup(
                    '🎉 Registration Successful! Welcome to LearnMore.',
                    'success',
                    10000
                );

                // Delay redirect to let user see popup
                setTimeout(() => {
                    window.location.href = 'home.html';
                }, 3000); // Wait 3 seconds before redirect (popup stays on screen if we didn't redirect, but redirect clears it)
            }, 1000);
        });
    });
});
