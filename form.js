// Store user data on signup
const signupUser = () => {
  const email = document.getElementById('signup-email').value.trim();
  const password = document.getElementById('signup-password').value.trim();

  if (email && password) {
    localStorage.setItem('quizUser', JSON.stringify({ email, password }));
    alert('Account created successfully!');
    window.location.href = 'index.html'; // ✅ Redirect to quiz page after signup
  } else {
    alert('Please fill all fields!');
  }
};

// Login user
const loginUser = () => {
  const email = document.getElementById('email').value.trim();
  const password = document.getElementById('password').value.trim();

  const storedUser = JSON.parse(localStorage.getItem('quizUser'));

  if (storedUser && email === storedUser.email && password === storedUser.password) {
    alert('Login successful!');
    window.location.href = 'index.html'; // ✅ Redirect to quiz page after login
  } else {
    alert('Invalid email or password!');
  }
};


//forgot password

// Recover password (demo purpose only!)
const recoverPassword = () => {
  const email = document.getElementById('forgot-email').value.trim();
  const storedUser = JSON.parse(localStorage.getItem('quizUser'));

  const result = document.getElementById('password-reminder');

  if (storedUser && email === storedUser.email) {
    result.textContent = `Your password is: "${storedUser.password}"`;
  } else {
    result.textContent = 'No account found with this email.';
    result.style.color = 'red';
  }
};

