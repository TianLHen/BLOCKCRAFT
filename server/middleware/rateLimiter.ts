import rateLimit from 'express-rate-limit';

/**
 * 通用速率限制
 */
export const generalLimiter = rateLimit({
  windowMs: 15 * 60 * 1000, // 15分钟
  max: 100, // 15分钟内最多100次请求
  message: {
    success: false,
    error: '请求过于频繁，请稍后再试',
  },
  standardHeaders: true,
  legacyHeaders: false,
});

/**
 * 严格速率限制（用于登录、注册等敏感操作）
 */
export const strictLimiter = rateLimit({
  windowMs: 15 * 60 * 1000, // 15分钟
  max: 10, // 15分钟内最多10次请求
  message: {
    success: false,
    error: '操作过于频繁，请稍后再试',
  },
  standardHeaders: true,
  legacyHeaders: false,
});

/**
 * API速率限制
 */
export const apiLimiter = rateLimit({
  windowMs: 60 * 1000, // 1分钟
  max: 60, // 1分钟内最多60次请求
  message: {
    success: false,
    error: 'API请求过于频繁',
  },
  standardHeaders: true,
  legacyHeaders: false,
});
