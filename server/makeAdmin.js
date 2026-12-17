
require('dotenv').config();

const mongoose = require('mongoose');
const User = require('./src/models/user');

async function makeAdmin() {
  try {
    await mongoose.connect(process.env.MONGO_URI);

    const email = 'student@example.com';

    const user = await User.findOne({ email });

    if (!user) {
      console.log('User not found!');
      return;
    }

    user.role = 'admin';
    await user.save();

    console.log('Admin role assigned successfully!');
    console.log('Email:', user.email);
    console.log('Role:', user.role);
  } catch (error) {
    console.log(error.message);
  } finally {
    await mongoose.disconnect();
  }
}

makeAdmin();
