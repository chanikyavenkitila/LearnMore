document.addEventListener('DOMContentLoaded', () => {
    const step1Form = document.getElementById('step1Form');
    const step2Form = document.getElementById('step2Form');
    const resetEmailInput = document.getElementById('resetEmail');
    
    // Passwords
    const newPassword = document.getElementById('newPassword');
    const confirmPassword = document.getElementById('confirmPassword');
    const passwordError = document.getElementById('passwordError');
    const otpCode = document.getElementById('otpCode');

    const API_BASE = 'http://localhost:8082/api/auth';

    window.toggleVisibility = function(fieldId, iconElement) {
        const field = document.getElementById(fieldId);
        if (field.type === "password") {
            field.type = "text";
            iconElement.textContent = "🙈"; 
        } else {
            field.type = "password";
            iconElement.textContent = "👁️";
        }
    }

    step1Form.addEventListener('submit', async (e) => {
        e.preventDefault();
        const email = resetEmailInput.value;

        try {
            const response = await fetch(`${API_BASE}/forgot-password`, {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({ email: email })
            });
            const message = await response.text();

            if (response.ok) {
                alert('OTP Sent! Please check your email inbox.');
                step1Form.style.display = 'none';
                step2Form.style.display = 'block';
            } else {
                alert('Error: ' + message);
            }
        } catch (error) {
            console.error('OTP Request Error:', error);
            alert('Failed to connect to the backend server. Is it running on port 8082?');
        }
    });

    step2Form.addEventListener('submit', async (e) => {
        e.preventDefault();
        
        // Final front-end validation
        if (newPassword.value !== confirmPassword.value) {
            passwordError.style.display = 'block';
            return;
        }
        passwordError.style.display = 'none';

        try {
            const response = await fetch(`${API_BASE}/reset-password`, {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({ 
                    email: resetEmailInput.value,
                    otp: otpCode.value,
                    newPassword: newPassword.value 
                })
            });
            const message = await response.text();

            if (response.ok) {
                alert('Success! ' + message);
                window.location.href = 'index.html'; // Send them back to login
            } else {
                alert('Error: ' + message);
            }
        } catch (error) {
            console.error('Password Reset Error:', error);
            alert('Failed to connect to the backend server.');
        }
    });
});
