import mongoose from 'mongoose';

const connectDB = async (): Promise<void> => {
  try {
    const mongoURI = process.env.MONGODB_URI || 'mongodb://localhost:27017/blockcraft';
    
    console.log('🔄 尝试连接 MongoDB...');
    
    await mongoose.connect(mongoURI, {
      serverSelectionTimeoutMS: 5000,
      connectTimeoutMS: 5000,
    });
    
    console.log('✅ MongoDB 连接成功');
  } catch (error) {
    console.warn('⚠️ MongoDB 连接失败:', error);
    console.warn('⚠️ 将在无数据库模式下运行 - API 功能受限');
    throw error;
  }
};

export default connectDB;
