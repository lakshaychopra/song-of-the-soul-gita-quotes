#!/usr/bin/env node

const mongoose = require('mongoose');
const bcrypt = require('bcryptjs');

// Load environment variables
require('dotenv').config({ path: '.env' });

const MONGODB_URI = process.env.MONGODB_URI;

const AdminSchema = new mongoose.Schema({
  username: { type: String, required: true, unique: true },
  password: { type: String, required: true },
}, { timestamps: true });

AdminSchema.methods.comparePassword = async function(candidatePassword) {
  return bcrypt.compare(candidatePassword, this.password);
};

const Admin = mongoose.model('Admin', AdminSchema);

async function checkAdmin() {
  try {
    console.log('Connecting to MongoDB...');
    await mongoose.connect(MONGODB_URI);
    console.log('Connected successfully');
    
    const admins = await Admin.find({});
    console.log('\nFound', admins.length, 'admin(s) in database:');
    
    for (const admin of admins) {
      console.log('\nAdmin:', admin.username);
      console.log('Created at:', admin.createdAt);
      console.log('Password hash:', admin.password.substring(0, 20) + '...');
      
      // Test password
      const testPassword = 'awesome17';
      const match = await admin.comparePassword(testPassword);
      console.log('Password "awesome17" matches:', match);
    }
    
  } catch (error) {
    console.error('Error:', error.message);
  } finally {
    await mongoose.disconnect();
    console.log('\nDisconnected from MongoDB');
  }
}

checkAdmin();