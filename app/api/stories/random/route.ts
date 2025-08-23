import { NextResponse } from 'next/server';
import dbConnect from '@/utils/mongodb';
import Story from '@/models/Story';

export async function GET() {
  try {
    await dbConnect();
    
    const count = await Story.countDocuments({ type: 'general' });
    
    if (count === 0) {
      return NextResponse.json({ error: 'No stories found' }, { status: 404 });
    }
    
    const random = Math.floor(Math.random() * count);
    const story = await Story.findOne({ type: 'general' }).skip(random);
    
    return NextResponse.json(story);
  } catch (error) {
    console.error('Error fetching random story:', error);
    return NextResponse.json({ error: 'Failed to fetch story' }, { status: 500 });
  }
}