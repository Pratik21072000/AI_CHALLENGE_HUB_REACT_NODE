import express from 'express';
import Submission from '../models/Submission.js';
import ChallengeAcceptance from '../models/ChallengeAcceptance.js';

const router = express.Router();

// Get all submissions
router.get('/', async (req, res) => {
  try {
    const { username, challengeId } = req.query;
    
    let whereClause = {};
    if (username) whereClause.username = username;
    if (challengeId) whereClause.challenge_id = challengeId;
    
    const submissions = await Submission.findAll({
      where: whereClause,
      order: [['submitted_at', 'DESC']]
    });
    
    res.json(submissions);
  } catch (error) {
    console.error('Get submissions error:', error);
    res.status(500).json({ error: 'Failed to fetch submissions' });
  }
});

// Submit a solution
router.post('/', async (req, res) => {
  try {
    const { username, challengeId, shortDescription, technologies, sourceCodeUrl, hostedAppUrl } = req.body;
    
    if (!username || !challengeId || !shortDescription) {
      return res.status(400).json({ error: 'Missing required fields' });
    }
    
    // Check if user has accepted this challenge
    const acceptance = await ChallengeAcceptance.findOne({
      where: {
        username,
        challenge_id: challengeId,
        status: ['Accepted', 'Needs Rework']
      }
    });
    
    if (!acceptance) {
      return res.status(400).json({ error: 'Challenge not accepted or already submitted' });
    }
    
    // Create submission
    const submission = await Submission.create({
      username,
      challenge_id: challengeId,
      short_description: shortDescription,
      technologies: technologies || '',
      source_code_url: sourceCodeUrl || '',
      hosted_app_url: hostedAppUrl || ''
    });
    
    // Update acceptance status to 'Submitted'
    await ChallengeAcceptance.update(
      { status: 'Submitted' },
      { where: { id: acceptance.id } }
    );
    
    res.status(201).json(submission);
  } catch (error) {
    console.error('Submit solution error:', error);
    res.status(500).json({ error: 'Failed to submit solution' });
  }
});

// Get single submission
router.get('/:id', async (req, res) => {
  try {
    const submission = await Submission.findByPk(req.params.id);
    
    if (!submission) {
      return res.status(404).json({ error: 'Submission not found' });
    }
    
    res.json(submission);
  } catch (error) {
    console.error('Get submission error:', error);
    res.status(500).json({ error: 'Failed to fetch submission' });
  }
});

// Delete submission
router.delete('/:id', async (req, res) => {
  try {
    const submission = await Submission.findByPk(req.params.id);
    
    if (!submission) {
      return res.status(404).json({ error: 'Submission not found' });
    }
    
    await submission.destroy();
    
    // Update acceptance status back to 'Accepted'
    await ChallengeAcceptance.update(
      { status: 'Accepted' },
      { 
        where: { 
          username: submission.username,
          challenge_id: submission.challenge_id
        } 
      }
    );
    
    res.json({ message: 'Submission deleted successfully' });
  } catch (error) {
    console.error('Delete submission error:', error);
    res.status(500).json({ error: 'Failed to delete submission' });
  }
});

export default router;
