import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

export default defineConfig(({ mode }) => ({
  plugins: [
    react(),
  ],
  
  build: {
    // 代码分割
    rollupOptions: {
      output: {
        manualChunks: {
          vendor: ['react', 'react-dom'],
          router: ['react-router-dom'],
          query: ['@tanstack/react-query'],
          ui: ['zustand', 'axios'],
        },
      },
    },
    // 目标浏览器
    target: 'es2020',
    // 压缩
    minify: 'terser',
    terserOptions: {
      compress: {
        drop_console: mode === 'production',
        drop_debugger: mode === 'production',
      },
    },
    // 禁用sourcemap以加快构建速度（生产环境）
    sourcemap: mode !== 'production',
  },
  
  // 开发服务器配置
  server: {
    port: 5000,
    host: '0.0.0.0',
    allowedHosts: true,
    hmr: false,
    watch: {
      usePolling: true,
      interval: 100,
    },
    // 预热常用文件
    warmup: {
      clientFiles: ['./src/main.tsx', './src/App.tsx'],
    },
  },
}));
