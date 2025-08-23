import { NextResponse } from 'next/server';
import dbConnect from '@/utils/mongodb';
import Admin from '@/models/Admin';

export async function POST(request: Request) {
  try {
    const { username, password, setupKey } = await request.json();
    
    console.log('Setup attempt for username:', username);
    console.log('Setup key provided:', setupKey);
    console.log('Expected setup key:', process.env.ADMIN_SETUP_KEY);
    
    if (setupKey !== process.env.ADMIN_SETUP_KEY) {
      return NextResponse.json({ error: 'Invalid setup key' }, { status: 403 });
    }
    
    await dbConnect();
    console.log('Connected to MongoDB');
    
    const existingAdmin = await Admin.findOne({ username });
    if (existingAdmin) {
      return NextResponse.json({ error: 'Admin already exists' }, { status: 400 });
    }
    
    const admin = new Admin({ username, password });
    await admin.save();
    console.log('Admin saved successfully');
    
    return NextResponse.json({ success: true, message: 'Admin created successfully' });
  } catch (error) {
    const errorMessage = error instanceof Error ? error.message : 'Unknown error';
    console.error('Setup error details:', errorMessage);
    return NextResponse.json({ 
      error: 'Setup failed', 
      details: errorMessage 
    }, { status: 500 });
  }
}