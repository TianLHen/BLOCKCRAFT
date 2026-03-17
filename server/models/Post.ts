import mongoose, { Document, Schema } from 'mongoose';

export interface IPost extends Document {
  title: string;
  content: string;
  author: mongoose.Types.ObjectId;
  category: 'discussion' | 'tutorial' | 'showcase' | 'resource' | 'help';
  tags: string[];
  images: string[];
  likes: mongoose.Types.ObjectId[];
  commentsCount: number;
  views: number;
  isPinned: boolean;
  isEssence: boolean;
  isLocked: boolean;
  createdAt: Date;
  updatedAt: Date;
}

const PostSchema: Schema = new Schema({
  title: {
    type: String,
    required: [true, '标题是必填项'],
    trim: true,
    minlength: [5, '标题至少5个字符'],
    maxlength: [100, '标题最多100个字符'],
  },
  content: {
    type: String,
    required: [true, '内容是必填项'],
    minlength: [10, '内容至少10个字符'],
  },
  author: {
    type: Schema.Types.ObjectId,
    ref: 'User',
    required: true,
  },
  category: {
    type: String,
    enum: ['discussion', 'tutorial', 'showcase', 'resource', 'help'],
    default: 'discussion',
    required: true,
  },
  tags: [{
    type: String,
    trim: true,
    maxlength: [20, '标签最多20个字符'],
  }],
  images: [{
    type: String,
  }],
  likes: [{
    type: Schema.Types.ObjectId,
    ref: 'User',
  }],
  commentsCount: {
    type: Number,
    default: 0,
  },
  views: {
    type: Number,
    default: 0,
  },
  isPinned: {
    type: Boolean,
    default: false,
  },
  isEssence: {
    type: Boolean,
    default: false,
  },
  isLocked: {
    type: Boolean,
    default: false,
  },
}, {
  timestamps: true,
});

PostSchema.index({ title: 'text', content: 'text' });
PostSchema.index({ author: 1, createdAt: -1 });
PostSchema.index({ category: 1, createdAt: -1 });
PostSchema.index({ isPinned: 1, createdAt: -1 });

export default mongoose.model<IPost>('Post', PostSchema);
