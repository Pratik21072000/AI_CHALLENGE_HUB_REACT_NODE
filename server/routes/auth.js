import express from 'express';
import User from '../models/User.js';

const router = express.Router();

// Login endpoint
router.post('/login', async (req, res) => {
  try {
    const { username, password } = req.body;
    
    if (!username || !password) {
      return res.status(400).json({ error: 'Username and password are required' });
    }
    
    // Find user
    const user = await User.findOne({ where: { username, is_active: true } });
    
    if (!user || user.password !== password) {
      return res.status(401).json({ error: 'Invalid credentials' });
    }
    
    // Return user data (excluding password)
    const userData = {
      username: user.username,
      role: user.role,
      displayName: user.display_name,
      department: user.department,
      points: user.points
    };
    
    res.json({ user: userData, message: 'Login successful' });
    
  } catch (error) {
    console.error('Login error:', error);
    res.status(500).json({ error: 'Login failed' });
  }
});

// Get current user endpoint (for session validation)
router.get('/me', async (req, res) => {
  try {
    const username = req.headers['x-username']; // Simple auth header
    
    if (!username) {
      return res.status(401).json({ error: 'Not authenticated' });
    }
    
    const user = await User.findOne({ where: { username, is_active: true } });
    
    if (!user) {
      return res.status(404).json({ error: 'User not found' });
    }
    
    const userData = {
      username: user.username,
      role: user.role,
      displayName: user.display_name,
      department: user.department,
      points: user.points
    };
    
    res.json({ user: userData });
    
  } catch (error) {
    console.error('Get user error:', error);
    res.status(500).json({ error: 'Failed to get user data' });
  }
});

export default router;
