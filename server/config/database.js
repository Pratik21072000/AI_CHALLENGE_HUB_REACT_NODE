import { Sequelize } from 'sequelize';
import path from 'path';
import { fileURLToPath } from 'url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

// Create SQLite database connection
const sequelize = new Sequelize({
  dialect: 'sqlite',
  storage: path.join(__dirname, '../../database.sqlite'),
  logging: console.log, // Enable SQL logging for development
  define: {
    timestamps: true, // Add createdAt and updatedAt automatically
    underscored: true, // Use snake_case for database columns
  }
});

export default sequelize;
