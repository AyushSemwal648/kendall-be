import mongoose, { Document, Schema } from 'mongoose';

export interface IBlogDocument extends Document {
  title: string;
  slug: string;
  body: string;
  excerpt: string;
  coverImage?: string;
  tags: string[];
  author: string;
  published: boolean;
  popular: boolean;
  createdAt: Date;
  updatedAt: Date;
}

const blogSchema = new Schema<IBlogDocument>(
  {
    title: { type: String, required: true, trim: true },
    slug: { type: String, required: true, unique: true },
    body: { type: String, required: true },
    excerpt: { type: String, maxlength: 300 },
    coverImage: { type: String },
    tags: [{ type: String }],
    author: { type: String, default: 'Admin' },
    published: { type: Boolean, default: false },
    popular: { type: Boolean, default: false },
  },
  { timestamps: true }
);

export default mongoose.model<IBlogDocument>('Blog', blogSchema);