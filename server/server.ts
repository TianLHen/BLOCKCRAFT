// ABOUTME: Express server with Vite integration
// ABOUTME: Handles API routes and serves frontend in dev/prod modes

import { createServer, type Server } from 'http';
import express from 'express';
import cors from 'cors';
import path from 'path';
import fs from 'fs';
import dotenv from 'dotenv';
import { setupVite } from './vite';
import connectDB from './config/database';
import authRoutes from './routes/auth';
import postsRoutes from './routes/posts';
import skinsRoutes from './routes/skins';
import { errorHandler } from './middleware/errorHandler';
import { securityMiddleware, validateRequest } from './middleware/security';
import { generalLimiter, strictLimiter, apiLimiter } from './middleware/rateLimiter';

dotenv.config();

const isDev = process.env.COZE_PROJECT_ENV !== 'PROD';
const port = parseInt(process.env.PORT || '5000', 10);
const hostname = process.env.HOSTNAME || 'localhost';
const app = express();
const server = createServer(app);

const uploadsDir = path.join(process.cwd(), 'uploads');
try {
  if (!fs.existsSync(uploadsDir)) {
    fs.mkdirSync(uploadsDir, { recursive: true });
    console.log(`✅ Created uploads directory: ${uploadsDir}`);
  }
} catch (error) {
  console.warn(`⚠️ Could not create uploads directory: ${error}`);
  console.warn('⚠️ File uploads may not work properly');
}

async function startServer(): Promise<Server> {
  try {
    await connectDB();
    console.log('✅ MongoDB connected successfully');
  } catch (error) {
    console.warn('⚠️ MongoDB connection failed - running in standalone mode');
    console.warn('API routes will not work, but frontend will be available');
  }

  if (isDev) {
    app.use((req, res, next) => {
      const start = Date.now();
      res.on('finish', () => {
        const ms = Date.now() - start;
        console.log(`${req.method} ${req.url} - ${ms}ms`);
      });
      next();
    });
  }

  app.use(cors());
  app.use(securityMiddleware);
  app.use(generalLimiter);
  app.use(express.json({ limit: '10mb' }));
  app.use(express.urlencoded({ extended: true, limit: '10mb' }));
  app.use(validateRequest);

  app.use('/uploads', express.static(uploadsDir));

  app.use('/api/auth', strictLimiter);
  app.use('/api/auth', authRoutes);
  app.use('/api/posts', apiLimiter);
  app.use('/api/posts', postsRoutes);
  app.use('/api/skins', apiLimiter);
  app.use('/api/skins', skinsRoutes);

  app.get('/api/health', (req, res) => {
    res.json({
      success: true,
      message: 'BlockCraft API is running',
      timestamp: new Date().toISOString(),
    });
  });

  await setupVite(app);

  // 404处理
  app.use((req, res) => {
    if (req.path.startsWith('/api/')) {
      res.status(404).json({
        success: false,
        error: 'API接口不存在',
      });
    }
  });
  
  app.use(errorHandler);

  server.once('error', err => {
    console.error('Server error:', err);
    process.exit(1);
  });

  server.listen(port, () => {
    console.log(`\n✨ Server running at http://${hostname}:${port}`);
    console.log(`📝 Environment: ${isDev ? 'development' : 'production'}`);
    console.log(`🎮 BlockCraft API Ready\n`);
  });

  return server;
}

startServer().catch(err => {
  console.error('Failed to start server:', err);
  process.exit(1);
});
