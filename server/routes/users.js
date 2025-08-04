import express from 'express';
import { Op } from 'sequelize';
import User from '../models/User.js';
import ChallengeAcceptance from '../models/ChallengeAcceptance.js';
import Submission from '../models/Submission.js';

const router = express.Router();

// Get all users
router.get('/', async (req, res) => {
  try {
    const users = await User.findAll({
      where: { is_active: true },
      attributes: ['username', 'role', 'display_name', 'department', 'points'],
      order: [['points', 'DESC'], ['display_name', 'ASC']]
    });
    
    res.json(users);
  } catch (error) {
    console.error('Get users error:', error);
    res.status(500).json({ error: 'Failed to fetch users' });
  }
});

// Get user by username
router.get('/:username', async (req, res) => {
  try {
    const user = await User.findOne({
      where: { username: req.params.username, is_active: true },
      attributes: ['username', 'role', 'display_name', 'department', 'points']
    });
    
    if (!user) {
      return res.status(404).json({ error: 'User not found' });
    }
    
    res.json(user);
  } catch (error) {
    console.error('Get user error:', error);
    res.status(500).json({ error: 'Failed to fetch user' });
  }
});

// Get leaderboard
router.get('/leaderboard/rankings', async (req, res) => {
  try {
    const users = await User.findAll({
      where: { 
        is_active: true,
        role: 'Employee' // Only include employees in leaderboard
      },
      attributes: ['username', 'display_name', 'department', 'points'],
      order: [['points', 'DESC']]
    });
    
    // Add rank and additional stats
    const leaderboard = await Promise.all(users.map(async (user, index) => {
      // Get completed challenges count
      const completedCount = await ChallengeAcceptance.count({
        where: {
          username: user.username,
          status: 'Approved'
        }
      });
      
      // Get active challenges count  
      const activeCount = await ChallengeAcceptance.count({
        where: {
          username: user.username,
          status: ['Accepted', 'Submitted', 'Pending Review', 'Under Review']
        }
      });
      
      // Get total submissions count
      const submissionsCount = await Submission.count({
        where: { username: user.username }
      });
      
      return {
        rank: index + 1,
        username: user.username,
        displayName: user.display_name,
        department: user.department,
        points: user.points,
        completedChallenges: completedCount,
        activeChallenges: activeCount,
        totalSubmissions: submissionsCount
      };
    }));
    
    res.json(leaderboard);
  } catch (error) {
    console.error('Get leaderboard error:', error);
    res.status(500).json({ error: 'Failed to fetch leaderboard' });
  }
});

// Update user points (Management only)
router.put('/:username/points', async (req, res) => {
  try {
    const userRole = req.headers['x-user-role'];
    
    if (userRole !== 'Management') {
      return res.status(403).json({ error: 'Access denied' });
    }
    
    const { points } = req.body;
    
    if (typeof points !== 'number') {
      return res.status(400).json({ error: 'Points must be a number' });
    }
    
    const [updatedRows] = await User.update(
      { points },
      { where: { username: req.params.username } }
    );
    
    if (updatedRows === 0) {
      return res.status(404).json({ error: 'User not found' });
    }
    
    const updatedUser = await User.findOne({
      where: { username: req.params.username },
      attributes: ['username', 'role', 'display_name', 'department', 'points']
    });
    
    res.json(updatedUser);
  } catch (error) {
    console.error('Update user points error:', error);
    res.status(500).json({ error: 'Failed to update user points' });
  }
});

export default router;
