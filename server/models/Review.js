import { DataTypes } from 'sequelize';
import sequelize from '../config/database.js';

const Review = sequelize.define('Review', {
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
  reviewer: {
    type: DataTypes.STRING,
    allowNull: false
  },
  status: {
    type: DataTypes.ENUM('Approved', 'Rejected', 'Needs Rework'),
    allowNull: false
  },
  feedback: {
    type: DataTypes.TEXT
  },
  points_awarded: {
    type: DataTypes.INTEGER,
    defaultValue: 0
  },
  reviewed_at: {
    type: DataTypes.DATE,
    allowNull: false,
    defaultValue: DataTypes.NOW
  }
});

export default Review;
