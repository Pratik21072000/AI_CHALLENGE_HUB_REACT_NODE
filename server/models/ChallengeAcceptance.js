import { DataTypes } from 'sequelize';
import sequelize from '../config/database.js';

const ChallengeAcceptance = sequelize.define('ChallengeAcceptance', {
  id: {
    type: DataTypes.INTEGER,
    primaryKey: true,
    autoIncrement: true
  },
  username: {
    type: DataTypes.STRING,
    allowNull: false
  },
  challenge_id: {
    type: DataTypes.STRING,
    allowNull: false
  },
  status: {
    type: DataTypes.ENUM('Accepted', 'Submitted', 'Pending Review', 'Under Review', 'Approved', 'Rejected', 'Needs Rework', 'Withdrawn'),
    allowNull: false,
    defaultValue: 'Accepted'
  },
  committed_date: {
    type: DataTypes.DATE,
    allowNull: false
  },
  accepted_at: {
    type: DataTypes.DATE,
    allowNull: false,
    defaultValue: DataTypes.NOW
  }
});

// Add indexes for performance
ChallengeAcceptance.addScope('byUser', (username) => ({
  where: { username }
}));

ChallengeAcceptance.addScope('byChallenge', (challengeId) => ({
  where: { challenge_id: challengeId }
}));

export default ChallengeAcceptance;
