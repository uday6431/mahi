function toggleForm(type) {
    const loginForm = document.getElementById('loginForm');
    const registerForm = document.getElementById('registerForm');

    // Toggle forms
    if(type === 'login') {
        loginForm.classList.add('show');
        registerForm.classList.remove('show');
    } else {
        registerForm.classList.add('show');
        loginForm.classList.remove('show');
    }
}
