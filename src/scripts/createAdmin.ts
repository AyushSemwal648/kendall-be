import mongoose from 'mongoose';
import dotenv from 'dotenv';
import Admin from '../models/Admin.js';

dotenv.config();

const createAdmin = async () => {
  await mongoose.connect(process.env.MONGO_URI as string);

  const ADMIN_EMAIL = process.env.ADMIN_EMAIL ?? 'admin@yourdomain.com';
  const ADMIN_PASSWORD = process.env.ADMIN_PASSWORD ?? 'yourpassword123';

  // Try to find any existing admin. If found, update email/password and save
  // (pre-save hook will hash the password). Otherwise, create a new admin.
  const existing = await Admin.findOne({});
  if (existing) {
    existing.email = ADMIN_EMAIL;
    existing.password = ADMIN_PASSWORD;
    await existing.save();
    console.log('Admin updated successfully');
    process.exit(0);
  }

  await Admin.create({ email: ADMIN_EMAIL, password: ADMIN_PASSWORD });

  console.log('Admin created successfully');
  process.exit(0);
};

createAdmin().catch(err => {
  console.error(err);
  process.exit(1);
});