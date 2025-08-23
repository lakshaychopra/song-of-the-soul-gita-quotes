import { NextResponse } from 'next/server';
import dbConnect from '@/utils/mongodb';
import Story from '@/models/Story';

export async function GET() {
  try {
    await dbConnect();
    const stories = await Story.find({}).sort({ createdAt: -1 });
    return NextResponse.json(stories);
  } catch (error) {
    console.error('Error fetching stories:', error);
    return NextResponse.json({ error: 'Failed to fetch stories' }, { status: 500 });
  }
}

export async function POST(request: Request) {
  try {
    const body = await request.json();
    await dbConnect();
    
    const story = new Story(body);
    await story.save();
    
    return NextResponse.json(story, { status: 201 });
  } catch (error) {
    console.error('Error creating story:', error);
    return NextResponse.json({ error: 'Failed to create story' }, { status: 500 });
  }
}