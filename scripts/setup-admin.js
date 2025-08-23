#!/usr/bin/env node

const readline = require('readline');
const axios = require('axios');
const https = require('https');

const rl = readline.createInterface({
  input: process.stdin,
  output: process.stdout
});

function question(query) {
  return new Promise(resolve => rl.question(query, resolve));
}

async function setupAdmin() {
  console.log('=== Admin Setup Script ===\n');
  
  const baseUrl = await question('Enter your base URL (default: http://localhost:3000): ') || 'http://localhost:3000';
  const username = await question('Enter admin username: ');
  const password = await question('Enter admin password: ');
  const setupKey = await question('Enter setup key (from ADMIN_SETUP_KEY env var): ');
  
  // Create axios instance with longer timeout for production servers
  const axiosInstance = axios.create({
    timeout: 30000,
    httpsAgent: new https.Agent({
      rejectUnauthorized: false // Allow self-signed certificates
    })
  });
  
  console.log('\nConnecting to:', `${baseUrl}/api/admin/setup`);
  
  try {
    const response = await axiosInstance.post(`${baseUrl}/api/admin/setup`, {
      username, 
      password, 
      setupKey
    });
    
    console.log('\n✅ Admin account created successfully!');
    console.log(`You can now login at ${baseUrl}/admin/login`);
  } catch (error) {
    if (error.response) {
      console.error('\n❌ Error:', error.response.data.error || 'Setup failed');
      if (error.response.data.details) {
        console.error('Details:', error.response.data.details);
      }
      console.error('Status:', error.response.status);
      console.error('Response data:', JSON.stringify(error.response.data, null, 2));
    } else if (error.request) {
      console.error('\n❌ Failed to connect to server');
      console.log('Make sure the URL is correct and the server is accessible');
      console.error('Error:', error.message);
    } else {
      console.error('\n❌ Error:', error.message);
      console.error('Full error:', error);
    }
  }
  
  rl.close();
}

setupAdmin();