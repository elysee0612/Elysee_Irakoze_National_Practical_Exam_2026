const jwt = require('jsonwebtoken');

const DEFAULT_USER = {
  username: 'admin',
  password: 'admin123'
};

const login = async (req, res) => {
  try {
    const { username, password } = req.body;

    if (!username || !password) {
      return res.status(400).json({ error: 'Username and password are required.' });
    }

    if (username !== DEFAULT_USER.username || password !== DEFAULT_USER.password) {
      return res.status(401).json({ error: 'Invalid login credentials.' });
    }

    const token = jwt.sign({ username }, process.env.JWT_SECRET || 'exam2026secret', {
      expiresIn: '8h'
    });

    return res.json({ token, username });
  } catch (error) {
    console.error('Login error:', error);
    return res.status(500).json({ error: 'Authentication failed. Please try again.' });
  }
};

module.exports = {
  login
};
