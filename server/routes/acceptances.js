import express from 'express';
import ChallengeAcceptance from '../models/ChallengeAcceptance.js';

const router = express.Router();

// Get all acceptances
router.get('/', async (req, res) => {
  try {
    const { username, challengeId } = req.query;
    
    let whereClause = {};
    if (username) whereClause.username = username;
    if (challengeId) whereClause.challenge_id = challengeId;
    
    const acceptances = await ChallengeAcceptance.findAll({
      where: whereClause,
      order: [['accepted_at', 'DESC']]
    });
    
    res.json(acceptances);
  } catch (error) {
    console.error('Get acceptances error:', error);
    res.status(500).json({ error: 'Failed to fetch acceptances' });
  }
});

// Accept a challenge
router.post('/', async (req, res) => {
  try {
    const { username, challengeId, committedDate } = req.body;
    
    if (!username || !challengeId || !committedDate) {
      return res.status(400).json({ error: 'Missing required fields' });
    }
    
    // Check if user already has an active acceptance for this challenge
    const existingAcceptance = await ChallengeAcceptance.findOne({
      where: {
        username,
        challenge_id: challengeId,
        status: ['Accepted', 'Submitted', 'Pending Review', 'Under Review']
      }
    });
    
    if (existingAcceptance) {
      return res.status(400).json({ error: 'Challenge already accepted' });
    }
    
    // Check if user has any other active challenge
    const activeChallenge = await ChallengeAcceptance.findOne({
      where: {
        username,
        status: ['Accepted', 'Submitted', 'Pending Review', 'Under Review']
      }
    });
    
    if (activeChallenge) {
      return res.status(400).json({ error: 'User already has an active challenge' });
    }
    
    const acceptance = await ChallengeAcceptance.create({
      username,
      challenge_id: challengeId,
      committed_date: new Date(committedDate),
      status: 'Accepted'
    });
    
    res.status(201).json(acceptance);
  } catch (error) {
    console.error('Accept challenge error:', error);
    res.status(500).json({ error: 'Failed to accept challenge' });
  }
});

// Update acceptance status
router.put('/:id', async (req, res) => {
  try {
    const { status } = req.body;
    
    if (!status) {
      return res.status(400).json({ error: 'Status is required' });
    }
    
    const [updatedRows] = await ChallengeAcceptance.update(
      { status },
      { where: { id: req.params.id } }
    );
    
    if (updatedRows === 0) {
      return res.status(404).json({ error: 'Acceptance not found' });
    }
    
    const updatedAcceptance = await ChallengeAcceptance.findByPk(req.params.id);
    res.json(updatedAcceptance);
  } catch (error) {
    console.error('Update acceptance error:', error);
    res.status(500).json({ error: 'Failed to update acceptance' });
  }
});

// Withdraw challenge
router.delete('/:id', async (req, res) => {
  try {
    const [updatedRows] = await ChallengeAcceptance.update(
      { status: 'Withdrawn' },
      { where: { id: req.params.id } }
    );
    
    if (updatedRows === 0) {
      return res.status(404).json({ error: 'Acceptance not found' });
    }
    
    res.json({ message: 'Challenge withdrawn successfully' });
  } catch (error) {
    console.error('Withdraw challenge error:', error);
    res.status(500).json({ error: 'Failed to withdraw challenge' });
  }
});

export default router;
