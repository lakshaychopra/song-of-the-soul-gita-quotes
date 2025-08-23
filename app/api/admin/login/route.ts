import { NextResponse } from 'next/server';
import dbConnect from '@/utils/mongodb';
import Admin from '@/models/Admin';
import jwt from 'jsonwebtoken';

export async function POST(request: Request) {
  try {
    const { username, password } = await request.json();
    
    console.log('Login attempt for username:', username);
    
    await dbConnect();
    console.log('Connected to MongoDB for login');
    
    const admin = await Admin.findOne({ username });
    console.log('Admin found:', !!admin);
    
    if (!admin) {
      console.log('Admin not found in database');
      return NextResponse.json({ error: 'Invalid credentials' }, { status: 401 });
    }
    
    const passwordMatch = await admin.comparePassword(password);
    console.log('Password match:', passwordMatch);
    
    if (!passwordMatch) {
      console.log('Password does not match');
      return NextResponse.json({ error: 'Invalid credentials' }, { status: 401 });
    }
    
    const token = jwt.sign(
      { id: admin._id, username: admin.username },
      process.env.JWT_SECRET || 'your-secret-key',
      { expiresIn: '7d' }
    );
    
    console.log('Token created successfully');
    
    const response = NextResponse.json({ success: true });
    response.cookies.set('admin-token', token, {
      httpOnly: true,
      secure: process.env.NODE_ENV === 'production',
      sameSite: 'lax',
      maxAge: 60 * 60 * 24 * 7,
    });
    
    console.log('Login successful for:', username);
    return response;
  } catch (error) {
    const errorMessage = error instanceof Error ? error.message : 'Unknown error';
    console.error('Login error details:', errorMessage);
    return NextResponse.json({ error: 'Login failed', details: errorMessage }, { status: 500 });
  }
}