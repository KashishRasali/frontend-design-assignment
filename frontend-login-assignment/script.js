const form = document.getElementById('loginForm');
const message = document.getElementById('message');

form.addEventListener('submit', (event) => {
  event.preventDefault();
  const email = document.getElementById('email').value.trim();
  const password = document.getElementById('password').value;
  if (!email || !password) {
    message.textContent = 'Please enter your email address and password.';
    return;
  }
  message.textContent = 'Login form submitted (demo only).';
});

document.getElementById('signupBtn').addEventListener('click', () => {
  message.textContent = 'Sign Up selected. Connect this button to your registration page.';
});

document.getElementById('forgotLink').addEventListener('click', (event) => {
  event.preventDefault();
  message.textContent = 'Password recovery selected. Add your reset-password page here.';
});
