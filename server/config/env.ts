/**
 * 环境变量验证配置
 */

import { z } from 'zod';

const envSchema = z.object({
  NODE_ENV: z.enum(['development', 'test', 'production']).default('development'),
  PORT: z.string().default('5000'),
  HOSTNAME: z.string().default('localhost'),
  MONGODB_URI: z.string().min(1, 'MONGODB_URI 是必需的'),
  JWT_SECRET: z.string().min(32, 'JWT_SECRET 至少需要32个字符'),
  JWT_EXPIRES_IN: z.string().default('7d'),
  JWT_REFRESH_EXPIRES_IN: z.string().default('30d'),
  MAX_FILE_SIZE: z.string().default('5242880'),
  UPLOAD_DIR: z.string().default('uploads'),
});

// 验证环境变量
const parsedEnv = envSchema.safeParse(process.env);

if (!parsedEnv.success) {
  console.error('❌ 环境变量验证失败:');
  parsedEnv.error.issues.forEach((issue) => {
    console.error(`  - ${issue.path.join('.')}: ${issue.message}`);
  });
  // 在开发环境中继续运行，使用默认值
  if (process.env.NODE_ENV !== 'production') {
    console.warn('⚠️ 开发模式下使用默认值继续运行...');
  } else {
    process.exit(1);
  }
}

export const env = parsedEnv.success 
  ? parsedEnv.data 
  : (envSchema.parse({}) as z.infer<typeof envSchema>);

export const isDev = env.NODE_ENV === 'development';
export const isProd = env.NODE_ENV === 'production';
export const isTest = env.NODE_ENV === 'test';

export default env;
