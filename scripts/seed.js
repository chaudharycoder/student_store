import dotenv from 'dotenv';
import mongoose from 'mongoose';
import bcrypt from 'bcryptjs';
import User from '../src/models/User.js';
import Activity from '../src/models/Activity.js';

dotenv.config();

async function main() {
  const MONGO_URI = process.env.MONGO_URI || 'mongodb+srv://ankit2022jee_db_user:2uZKMuYVS41OvXhy@cluster0.whcd10e.mongodb.net/';
  await mongoose.connect(MONGO_URI);
  console.log('Seeding users...');
  await User.deleteMany({});
  await Activity.deleteMany({});
  const pass = await bcrypt.hash('password123', 10);
  const student = await User.create({ name: 'Student One', email: 'student@example.com', passwordHash: pass, role: 'student' });
  const faculty = await User.create({ name: 'Faculty One', email: 'faculty@example.com', passwordHash: pass, role: 'faculty' });
  await Activity.create({ userId: student._id, type: 'mooc', title: 'Coursera: Data Analytics', org: 'Coursera', status: 'submitted', tags: ['mooc','data'], evidenceUrls: [] });
  console.log('Done. Users: student@example.com / faculty@example.com (password: password123)');
  await mongoose.disconnect();
}

main().catch(e => { console.error(e); process.exit(1); });
