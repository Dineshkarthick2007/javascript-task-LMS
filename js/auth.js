document.addEventListener('DOMContentLoaded', () => {
    const loginForm = document.getElementById('login-form');
    const usernameInput = document.getElementById('username');
    const passwordInput = document.getElementById('password');
    const usernameError = document.getElementById('username-error');
    const passwordError = document.getElementById('password-error');
    if (!loginForm) return;
    loginForm.addEventListener('submit', (e) => {
        e.preventDefault();
        usernameError.style.display = 'none';
        passwordError.style.display = 'none';
        const username = usernameInput.value.trim();
        const password = passwordInput.value.trim();
        let isValid = true;
        if (!username) {
            usernameError.textContent = 'Username is required';
            usernameError.style.display = 'block';
            isValid = false;
        }
        if (!password) {
            passwordError.textContent = 'Password is required';
            passwordError.style.display = 'block';
            isValid = false;
        }
        if (isValid) {
            localStorage.setItem('lms_username', username);

            // Replaced custom AlertSystem with basic browser alert popup
            alert('Login successful!');

            window.location.href = 'dashboard.html';
        } else {
            // Also using basic alert for errors for consistency
            alert('Please fix the errors in the form.');
        }
    });
});
