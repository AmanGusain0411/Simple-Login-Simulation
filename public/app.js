document.getElementById('login-form').addEventListener('submit', async (e) => {
  e.preventDefault();
  const username = document.getElementById('username').value.trim();
  const password = document.getElementById('password').value;
  const messageEl = document.getElementById('message');
  messageEl.textContent = 'Checking...';

  try {
    const res = await fetch('/login', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ username, password })
    });

    const data = await res.json();
    if (res.ok && data.success) {
      messageEl.textContent = data.message || 'Login successful';
      messageEl.style.color = 'green';
    } else if (res.status === 401) {
      messageEl.textContent = data.message || 'Invalid credentials';
      messageEl.style.color = 'crimson';
    } else {
      messageEl.textContent = data.message || 'Error';
      messageEl.style.color = 'crimson';
    }
  } catch (err) {
    messageEl.textContent = 'Network error';
    messageEl.style.color = 'crimson';
  }
});
