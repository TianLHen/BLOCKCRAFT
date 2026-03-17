import { Request, Response, NextFunction } from 'express';
import { AppError } from '../utils/errors';

/**
 * 错误处理中间件
 */
export const errorHandler = (
  error: Error,
  req: Request,
  res: Response,
  next: NextFunction
) => {
  console.error('Error:', error);

  // Mongoose验证错误
  if (error.name === 'ValidationError') {
    const errors = Object.values((error as any).errors).map(
      (err: any) => err.message
    );
    return res.status(400).json({
      success: false,
      error: '数据验证失败',
      details: errors,
    });
  }

  // Mongoose重复键错误
  if ((error as any).code === 11000) {
    const field = Object.keys((error as any).keyValue)[0];
    return res.status(409).json({
      success: false,
      error: `${field} 已存在`,
    });
  }

  // Mongoose Cast错误
  if (error.name === 'CastError') {
    return res.status(400).json({
      success: false,
      error: '无效的ID格式',
    });
  }

  // JWT错误
  if (error.name === 'JsonWebTokenError') {
    return res.status(401).json({
      success: false,
      error: '无效的Token',
    });
  }

  if (error.name === 'TokenExpiredError') {
    return res.status(401).json({
      success: false,
      error: 'Token已过期',
    });
  }

  // 自定义AppError
  if (error instanceof AppError) {
    return res.status(error.statusCode).json({
      success: false,
      error: error.message,
    });
  }

  // 默认500错误
  res.status(500).json({
    success: false,
    error: process.env.NODE_ENV === 'production' 
      ? '服务器内部错误' 
      : error.message,
  });
};
