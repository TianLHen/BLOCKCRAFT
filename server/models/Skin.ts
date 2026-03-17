import mongoose, { Document, Schema } from 'mongoose';

export interface ISkin extends Document {
  name: string;
  description: string;
  author: mongoose.Types.ObjectId;
  imageUrl: string;
  downloadUrl: string;
  category: 'warrior' | 'magic' | 'animal' | 'anime' | 'movie' | 'game' | 'original';
  tags: string[];
  likes: mongoose.Types.ObjectId[];
  downloads: number;
  views: number;
  isFeatured: boolean;
  isRecent: boolean;
  isApproved: boolean;
  createdAt: Date;
  updatedAt: Date;
}

const SkinSchema: Schema = new Schema({
  name: {
    type: String,
    required: [true, '皮肤名称是必填项'],
    trim: true,
    minlength: [2, '名称至少2个字符'],
    maxlength: [50, '名称最多50个字符'],
  },
  description: {
    type: String,
    trim: true,
    maxlength: [500, '描述最多500个字符'],
    default: '',
  },
  author: {
    type: Schema.Types.ObjectId,
    ref: 'User',
    required: true,
  },
  imageUrl: {
    type: String,
    required: [true, '预览图片是必填项'],
  },
  downloadUrl: {
    type: String,
    required: [true, '下载链接是必填项'],
  },
  category: {
    type: String,
    enum: ['warrior', 'magic', 'animal', 'anime', 'movie', 'game', 'original'],
    default: 'original',
    required: true,
  },
  tags: [{
    type: String,
    trim: true,
    maxlength: [20, '标签最多20个字符'],
  }],
  likes: [{
    type: Schema.Types.ObjectId,
    ref: 'User',
  }],
  downloads: {
    type: Number,
    default: 0,
  },
  views: {
    type: Number,
    default: 0,
  },
  isFeatured: {
    type: Boolean,
    default: false,
  },
  isRecent: {
    type: Boolean,
    default: true,
  },
  isApproved: {
    type: Boolean,
    default: true,
  },
}, {
  timestamps: true,
});

SkinSchema.index({ name: 'text', description: 'text' });
SkinSchema.index({ category: 1, createdAt: -1 });
SkinSchema.index({ author: 1, createdAt: -1 });
SkinSchema.index({ isFeatured: 1, createdAt: -1 });
SkinSchema.index({ likes: -1, createdAt: -1 });
SkinSchema.index({ downloads: -1, createdAt: -1 });

export default mongoose.model<ISkin>('Skin', SkinSchema);
