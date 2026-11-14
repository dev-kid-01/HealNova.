const mongoose = require('mongoose');
const dotenv = require('dotenv');
dotenv.config();

const User = require('../modules/user/user.model');

const MONGO_URI = process.env.MONGO_URI || process.env.MONGODB_URI || 'mongodb://localhost:27017/smart-healthcare';

const demoUsers = [
  {
    firstName: 'Alex',
    lastName: 'Vance',
    email: 'admin@healnova.com',
    password: 'Admin@123456',
    phone: '+12345678901',
    dateOfBirth: new Date('1985-06-15'),
    gender: 'male',
    role: 'admin',
    isVerified: true,
    isActive: true,
    adminInfo: {
      permissions: ['user_management', 'doctor_verification', 'analytics', 'inventory', 'logs'],
      department: 'Administration'
    }
  },
  {
    firstName: 'Sarah',
    lastName: 'Mitchell',
    email: 'doctor@healnova.com',
    password: 'Doctor@123456',
    phone: '+12345678902',
    dateOfBirth: new Date('1988-04-20'),
    gender: 'female',
    role: 'doctor',
    isVerified: true,
    isActive: true,
    doctorInfo: {
      specialization: ['Cardiology', 'Internal Medicine'],
      experience: 12,
      licenseNumber: 'MD-NOV-7842',
      consultationFee: 80,
      rating: 4.9,
      totalReviews: 142
    }
  },
  {
    firstName: 'David',
    lastName: 'Miller',
    email: 'patient@healnova.com',
    password: 'Patient@123456',
    phone: '+12345678903',
    dateOfBirth: new Date('1994-09-10'),
    gender: 'male',
    role: 'patient',
    isVerified: true,
    isActive: true,
    patientInfo: {
      bloodGroup: 'O+',
      height: 178,
      weight: 72,
      allergies: ['Penicillin']
    }
  }
];

async function seed() {
  try {
    await mongoose.connect(MONGO_URI);
    console.log('✅ Connected to MongoDB for seeding');

    for (const userData of demoUsers) {
      const exists = await User.findOne({ email: userData.email });
      if (!exists) {
        const user = new User(userData);
        await user.save();
        console.log(`Created demo ${userData.role}: ${userData.email}`);
      } else {
        console.log(`Demo ${userData.role} (${userData.email}) already exists.`);
      }
    }

    console.log('Seeding completed successfully!');
    process.exit(0);
  } catch (error) {
    console.error('Seeding error:', error);
    process.exit(1);
  }
}

seed();
