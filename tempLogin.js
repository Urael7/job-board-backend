require('dotenv').config();
const mongoose = require('mongoose');
const jwt = require('jsonwebtoken');
const User = require('./models/User');
const connectDB = require('./config/db');

const getToken = async () => {
  await connectDB();

  const admin = await User.findOne({ email: 'admin@test.com' });

  if (!admin) {
    console.log('Admin not found!');
    process.exit();
  }

  const token = jwt.sign({ id: admin._id }, process.env.JWT_SECRET, {
    expiresIn: '1d',
  });

  console.log('\n✅ Your token:\n');
  console.log(token);
  console.log('\nCopy this and use it in Postman as: Bearer <token>\n');
  process.exit();
};

getToken();