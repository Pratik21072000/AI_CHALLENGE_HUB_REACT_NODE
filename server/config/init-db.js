import sequelize from './database.js';
import User from '../models/User.js';
import Challenge from '../models/Challenge.js';
import ChallengeAcceptance from '../models/ChallengeAcceptance.js';
import Submission from '../models/Submission.js';
import Review from '../models/Review.js';

// Sample data
const seedUsers = [
  {
    username: 'employee01',
    password: 'pass123',
    role: 'Employee',
    display_name: 'John Doe',
    department: 'Engineering',
    points: 150
  },
  {
    username: 'employee02',
    password: 'pass234',
    role: 'Employee',
    display_name: 'Lisa Thompson',
    department: 'Design',
    points: 120
  },
  {
    username: 'employee03',
    password: 'pass345',
    role: 'Employee',
    display_name: 'Mike Chen',
    department: 'Product',
    points: 100
  },
  {
    username: 'manager01',
    password: 'admin456',
    role: 'Management',
    display_name: 'Sarah Wilson',
    department: 'Management',
    points: 0
  }
];

const seedChallenges = [
  {
    id: 'challenge_1',
    title: 'Build a Task Management System',
    description: 'Create a comprehensive task management application with user authentication, project organization, and team collaboration features.',
    full_description: 'Develop a modern task management system that allows users to create, organize, and track tasks effectively. The system should include user authentication, project organization, task assignment, progress tracking, and basic reporting features.\n\nKey requirements:\n- User registration and authentication\n- Project creation and management\n- Task creation, editing, and deletion\n- Task assignment to team members\n- Priority levels and due dates\n- Progress tracking and status updates\n- Basic reporting and analytics\n- Responsive design for mobile and desktop',
    expected_outcome: 'A fully functional task management system with clean, intuitive UI, robust backend, and comprehensive documentation. The solution should demonstrate best practices in software architecture, database design, and user experience.',
    points: 100,
    penalty_points: 20,
    difficulty: 'Medium',
    category: 'Full Stack Development',
    tags: ['React', 'Node.js', 'Database', 'Authentication', 'REST API'],
    attachments: ['requirements.pdf', 'ui-mockups.png'],
    deadline: new Date('2024-12-31'),
    created_by: 'Sarah Wilson'
  },
  {
    id: 'challenge_2',
    title: 'E-commerce Product Catalog',
    description: 'Design and implement a scalable e-commerce product catalog with search, filtering, and recommendation features.',
    full_description: 'Build a comprehensive e-commerce product catalog system that can handle thousands of products with advanced search and filtering capabilities.\n\nFeatures to implement:\n- Product listing with pagination\n- Advanced search with filters (price, category, ratings, etc.)\n- Product details page with image gallery\n- Shopping cart functionality\n- User reviews and ratings\n- Product recommendations\n- Inventory management\n- Admin panel for product management',
    expected_outcome: 'A scalable e-commerce catalog system with excellent performance, intuitive search functionality, and modern UI design. Include proper error handling, loading states, and mobile responsiveness.',
    points: 120,
    penalty_points: 25,
    difficulty: 'Hard',
    category: 'E-commerce',
    tags: ['React', 'Redux', 'Node.js', 'MongoDB', 'Search', 'Payment'],
    attachments: ['product-specs.pdf'],
    deadline: new Date('2024-12-25'),
    created_by: 'Sarah Wilson'
  },
  {
    id: 'challenge_3',
    title: 'Real-time Chat Application',
    description: 'Create a real-time messaging application with rooms, file sharing, and notification features.',
    full_description: 'Develop a real-time chat application that supports multiple chat rooms, private messaging, file sharing, and push notifications.\n\nCore features:\n- Real-time messaging using WebSockets\n- Multiple chat rooms\n- Private direct messages\n- File and image sharing\n- Message history and search\n- User presence indicators\n- Push notifications\n- Emoji and reaction support\n- Message encryption for security',
    expected_outcome: 'A fully functional real-time chat application with smooth user experience, reliable message delivery, and secure communication protocols.',
    points: 80,
    penalty_points: 15,
    difficulty: 'Medium',
    category: 'Real-time Applications',
    tags: ['Socket.IO', 'React', 'Node.js', 'WebRTC', 'Real-time'],
    attachments: [],
    deadline: new Date('2024-12-20'),
    created_by: 'Sarah Wilson'
  }
];

async function initializeDatabase() {
  try {
    console.log('🔄 Initializing database...');
    
    // Test connection
    await sequelize.authenticate();
    console.log('✅ Database connection established successfully.');
    
    // Sync all models
    await sequelize.sync({ force: true }); // Use force: true to recreate tables
    console.log('✅ Database tables created successfully.');
    
    // Seed users
    await User.bulkCreate(seedUsers);
    console.log('✅ Users seeded successfully.');
    
    // Seed challenges
    await Challenge.bulkCreate(seedChallenges);
    console.log('✅ Challenges seeded successfully.');
    
    console.log('🎉 Database initialization completed!');
    
    return true;
  } catch (error) {
    console.error('❌ Database initialization failed:', error);
    return false;
  }
}

export { initializeDatabase };
