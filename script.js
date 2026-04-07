// Password toggle functionality
function togglePassword() {
    const passwordInput = document.getElementById('password');
    const toggleIcon = document.querySelector('.toggle img');
    
    if (passwordInput.type === 'password') {
        passwordInput.type = 'text';
        toggleIcon.src = './assets/eye.png';
    } else {
        passwordInput.type = 'password';
        toggleIcon.src = './assets/hide.png';
    }
}

// Sign In form validation
const signinForm = document.getElementById('signinForm');
if (signinForm) {
    signinForm.addEventListener('submit', function(e) {
        e.preventDefault();
        const username = document.getElementById('username').value.trim();
        const email = document.getElementById('email').value.trim();
        const password = document.getElementById('password').value;

        if (!username || !email || !password) {
            alert('Please fill in all fields!');
            return;
        }

        if (username.length < 5) {
            alert('Username must be at least 5 characters!');
            return;
        }

        alert('Signed In!');
        window.location.href = 'https://pokemonshowdown.com/';
    });
}

// Sign Up form validation
const signupForm = document.getElementById('signupForm');
if (signupForm) {
    signupForm.addEventListener('submit', function(e) {
        e.preventDefault();
        const username = document.getElementById('username').value.trim();
        const email = document.getElementById('email').value.trim();
        const password = document.getElementById('password').value;
        const confirmPassword = document.getElementById('confirmPassword').value;

        if (!username || !email || !password || !confirmPassword) {
            alert('Please fill in all fields!');
            return;
        }

        if (username.length < 5) {
            alert('Username must be at least 5 characters!');
            return;
        }

        if (password.length < 8) {
            alert('Password must be at least 8 characters!');
            return;
        }

        if (password !== confirmPassword) {
            alert('Passwords do not match!');
            return;
        }

        alert('Signed Up!');
        window.location.href = './index.html';
    });
}