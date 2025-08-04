import express from 'express';
import Challenge from '../models/Challenge.js';

const router = express.Router();

// Get all challenges
router.get('/', async (req, res) => {
  try {
    const challenges = await Challenge.findAll({
      where: { is_active: true },
      order: [['created_at', 'DESC']]
    });
    
    res.json(challenges);
  } catch (error) {
    console.error('Get challenges error:', error);
    res.status(500).json({ error: 'Failed to fetch challenges' });
  }
});

// Get single challenge
router.get('/:id', async (req, res) => {
  try {
    const challenge = await Challenge.findOne({
      where: { id: req.params.id, is_active: true }
    });
    
    if (!challenge) {
      return res.status(404).json({ error: 'Challenge not found' });
    }
    
    res.json(challenge);
  } catch (error) {
    console.error('Get challenge error:', error);
    res.status(500).json({ error: 'Failed to fetch challenge' });
  }
});

// Create new challenge (Management only)
router.post('/', async (req, res) => {
  try {
    const userRole = req.headers['x-user-role'];
    
    if (userRole !== 'Management') {
      return res.status(403).json({ error: 'Access denied' });
    }
    
    const challenge = await Challenge.create(req.body);
    res.status(201).json(challenge);
  } catch (error) {
    console.error('Create challenge error:', error);
    res.status(500).json({ error: 'Failed to create challenge' });
  }
});

// Update challenge (Management only)
router.put('/:id', async (req, res) => {
  try {
    const userRole = req.headers['x-user-role'];
    
    if (userRole !== 'Management') {
      return res.status(403).json({ error: 'Access denied' });
    }
    
    const [updatedRows] = await Challenge.update(req.body, {
      where: { id: req.params.id }
    });
    
    if (updatedRows === 0) {
      return res.status(404).json({ error: 'Challenge not found' });
    }
    
    const updatedChallenge = await Challenge.findByPk(req.params.id);
    res.json(updatedChallenge);
  } catch (error) {
    console.error('Update challenge error:', error);
    res.status(500).json({ error: 'Failed to update challenge' });
  }
});

// Delete challenge (Management only)
router.delete('/:id', async (req, res) => {
  try {
    const userRole = req.headers['x-user-role'];
    
    if (userRole !== 'Management') {
      return res.status(403).json({ error: 'Access denied' });
    }
    
    const deletedRows = await Challenge.update(
      { is_active: false },
      { where: { id: req.params.id } }
    );
    
    if (deletedRows[0] === 0) {
      return res.status(404).json({ error: 'Challenge not found' });
    }
    
    res.json({ message: 'Challenge deleted successfully' });
  } catch (error) {
    console.error('Delete challenge error:', error);
    res.status(500).json({ error: 'Failed to delete challenge' });
  }
});

export default router;
