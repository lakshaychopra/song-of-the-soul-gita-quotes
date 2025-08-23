#!/usr/bin/env node

const mongoose = require('mongoose');
require('dotenv').config({ path: '.env' });

const MONGODB_URI = process.env.MONGODB_URI;

const StorySchema = new mongoose.Schema({
  title: { type: String, required: true },
  content: { type: String, required: true },
  type: { type: String, enum: ['general', 'jyotirlinga'], required: true },
  jyotirlingaName: { type: String },
  slug: { type: String, unique: true, sparse: true },
  metaDescription: { type: String },
}, { timestamps: true });

const Story = mongoose.model('Story', StorySchema);

async function addTestStory() {
  try {
    console.log('Connecting to MongoDB...');
    await mongoose.connect(MONGODB_URI);
    console.log('Connected successfully');
    
    const testStory = new Story({
      title: 'The Origin of Shiva Linga',
      content: `Once upon a time, Brahma and Vishnu were arguing about who was supreme among them. Their argument turned into a fierce battle that shook the entire universe.

To settle their dispute, a massive pillar of fire appeared before them, stretching infinitely in both directions. A divine voice proclaimed that whoever could find the end of this pillar would be considered supreme.

Vishnu took the form of a boar (Varaha) and traveled downward for thousands of years but could not find the bottom. Brahma took the form of a swan and flew upward for thousands of years but could not find the top.

Finally, they both realized that this pillar was Lord Shiva himself, who is infinite and beyond comprehension. They bowed before the pillar, and Lord Shiva appeared in his divine form.

This is why Shiva is worshipped in the form of the Linga - representing the infinite, formless nature of the divine.`,
      type: 'general',
      metaDescription: 'The story of how the Shiva Linga came to be worshipped'
    });
    
    await testStory.save();
    console.log('Test story added successfully!');
    
    const count = await Story.countDocuments();
    console.log(`Total stories in database: ${count}`);
    
  } catch (error) {
    console.error('Error:', error.message);
  } finally {
    await mongoose.disconnect();
    console.log('Disconnected from MongoDB');
  }
}

addTestStory();