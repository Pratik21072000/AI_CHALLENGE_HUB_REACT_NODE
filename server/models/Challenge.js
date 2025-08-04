import { DataTypes } from 'sequelize';
import sequelize from '../config/database.js';

const Challenge = sequelize.define('Challenge', {
  id: {
    type: DataTypes.STRING,
    primaryKey: true
  },
  title: {
    type: DataTypes.STRING,
    allowNull: false
  },
  description: {
    type: DataTypes.TEXT,
    allowNull: false
  },
  full_description: {
    type: DataTypes.TEXT
  },
  expected_outcome: {
    type: DataTypes.TEXT
  },
  points: {
    type: DataTypes.INTEGER,
    allowNull: false
  },
  penalty_points: {
    type: DataTypes.INTEGER,
    defaultValue: 0
  },
  difficulty: {
    type: DataTypes.ENUM('Easy', 'Medium', 'Hard'),
    allowNull: false
  },
  category: {
    type: DataTypes.STRING,
    allowNull: false
  },
  tags: {
    type: DataTypes.JSON // Store as JSON array
  },
  attachments: {
    type: DataTypes.JSON // Store as JSON array
  },
  deadline: {
    type: DataTypes.DATE,
    allowNull: false
  },
  created_by: {
    type: DataTypes.STRING,
    allowNull: false
  },
  is_active: {
    type: DataTypes.BOOLEAN,
    defaultValue: true
  }
});

export default Challenge;
