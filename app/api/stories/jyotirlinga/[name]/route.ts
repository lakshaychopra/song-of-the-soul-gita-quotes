import { NextResponse } from 'next/server';
import dbConnect from '@/utils/mongodb';
import Story from '@/models/Story';

export async function GET(
  request: Request,
  { params }: { params: { name: string } }
) {
  try {
    await dbConnect();
    
    const story = await Story.findOne({ 
      type: 'jyotirlinga', 
      jyotirlingaName: params.name 
    });
    
    if (!story) {
      return NextResponse.json({ error: 'Story not found' }, { status: 404 });
    }
    
    return NextResponse.json(story);
  } catch (error) {
    console.error('Error fetching jyotirlinga story:', error);
    return NextResponse.json({ error: 'Failed to fetch story' }, { status: 500 });
  }
}