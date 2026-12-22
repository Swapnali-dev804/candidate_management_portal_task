import dotenv from 'dotenv';
import bcrypt from 'bcrypt';
import { connectDatabase, sequelize } from './config/database';
import { User } from './models/User';

dotenv.config();

async function seedAdmin() {
  try {
    await connectDatabase();
    const email = process.env.ADMIN_EMAIL || 'admin@example.com';
    const existing = await User.findOne({ where: { email } });
    if (existing) {
      console.log(`Admin ${email} already exists`);
      return;
    }
    const password = process.env.ADMIN_PASSWORD || 'Admin@123';
    const hashedPassword = await bcrypt.hash(password, 10);
    await User.create({ name: 'Administrator', email, password: hashedPassword, role: 'ADMIN', isActive: true });
    console.log(`Admin created: ${email}`);
  } finally {
    await sequelize.close();
  }
}
seedAdmin().catch(error => { console.error(error); process.exit(1); });
