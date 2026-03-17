import helmet from 'helmet';
import { Request, Response, NextFunction } from 'express';

/**
 * 安全中间件配置
 */
export const securityMiddleware = helmet({
  contentSecurityPolicy: {
    directives: {
      defaultSrc: ["'self'"],
      scriptSrc: ["'self'", "'unsafe-inline'", "'unsafe-eval'"],
      styleSrc: ["'self'", "'unsafe-inline'", 'https://fonts.googleapis.com'],
      fontSrc: ["'self'", 'https://fonts.gstatic.com'],
      imgSrc: ["'self'", 'data:', 'https:', 'http:'],
      connectSrc: ["'self'", 'ws:', 'wss:'],
    },
  },
  crossOriginEmbedderPolicy: false,
  hsts: {
    maxAge: 31536000, // 1年
    includeSubDomains: true,
    preload: true,
  },
  frameguard: {
    action: 'deny',
  },
  xssFilter: true,
  noSniff: true,
  permittedCrossDomainPolicies: false,
});

/**
 * CSP报告中间件（可选，用于调试）
 */
export const cspReportMiddleware = (
  req: Request,
  res: Response,
  next: NextFunction
) => {
  if (req.method === 'POST' && req.originalUrl === '/csp-violation-report-endpoint') {
    console.log('CSP Violation:', req.body);
    res.status(204).end();
  } else {
    next();
  }
};

/**
 * 请求验证中间件
 */
export const validateRequest = (req: Request, res: Response, next: NextFunction) => {
  // 检查Content-Type
  if (req.method === 'POST' || req.method === 'PUT') {
    const contentType = req.headers['content-type'];
    if (contentType && !contentType.includes('application/json') && !contentType.includes('multipart/form-data')) {
      return res.status(415).json({
        success: false,
        error: '不支持的Content-Type',
      });
    }
  }
  
  // 检查请求体大小（由express.json中间件处理，但这里可以添加额外检查）
  next();
};
