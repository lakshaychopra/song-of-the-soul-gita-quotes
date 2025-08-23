import mongoose, { Schema, Document } from 'mongoose';

export interface IStory extends Document {
  title: string;
  content: string;
  type: 'general' | 'jyotirlinga';
  jyotirlingaName?: string;
  slug?: string;
  metaDescription?: string;
  createdAt: Date;
  updatedAt: Date;
}

const StorySchema: Schema = new Schema({
  title: { type: String, required: true },
  content: { type: String, required: true },
  type: { type: String, enum: ['general', 'jyotirlinga'], required: true },
  jyotirlingaName: { type: String },
  slug: { type: String, unique: true, sparse: true },
  metaDescription: { type: String },
}, { timestamps: true });

StorySchema.index({ type: 1 });
StorySchema.index({ jyotirlingaName: 1 });
StorySchema.index({ slug: 1 });

export default mongoose.models.Story || mongoose.model<IStory>('Story', StorySchema);