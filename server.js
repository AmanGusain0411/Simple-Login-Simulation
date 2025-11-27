const express = require('express');
const app = express();
const PORT = process.env.PORT || 3000;

app.use(express.json());

// Serve the static UI from the `public` directory
app.use(express.static('public'));

// Hardcoded (demo) user - replace with env / DB in real apps
const user = {
  username: "admin",
  password: "1234"
};

app.post('/login', (req, res) => {
  const { username, password } = req.body || {};

  if (!username || !password) {
    return res.status(400).json({ success: false, message: 'username and password are required' });
  }

  if (username === user.username && password === user.password) {
    return res.status(200).json({ success: true, message: 'Login successful!' });
  }

  return res.status(401).json({ success: false, message: 'Invalid credentials' });
});

app.listen(PORT, () => {
  console.log(`Server running on http://localhost:${PORT}`);
});