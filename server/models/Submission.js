import { DataTypes } from 'sequelize';
import sequelize from '../config/database.js';

const Submission = sequelize.define('Submission', {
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
  short_description: {
    type: DataTypes.TEXT,
    allowNull: false
  },
  technologies: {
    type: DataTypes.STRING
  },
  source_code_url: {
    type: DataTypes.STRING
  },
  hosted_app_url: {
    type: DataTypes.STRING
  },
  submitted_at: {
    type: DataTypes.DATE,
    allowNull: false,
    defaultValue: DataTypes.NOW
  },
  is_submitted: {
    type: DataTypes.BOOLEAN,
    defaultValue: true
  }
});

export default Submission;
