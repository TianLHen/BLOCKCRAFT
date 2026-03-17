import { Response } from 'express';
import { body, validationResult } from 'express-validator';
import Comment from '../models/Comment';
import Post from '../models/Post';
import { AuthRequest } from '../middleware/auth';

export const createComment = async (req: AuthRequest, res: Response): Promise<void> => {
  try {
    if (!req.user) {
      res.status(401).json({
        success: false,
        error: '未登录',
        message: '请先登录',
      });
      return;
    }

    const errors = validationResult(req);
    if (!errors.isEmpty()) {
      res.status(400).json({
        success: false,
        error: '参数错误',
        details: errors.array(),
      });
      return;
    }

    const { postId } = req.params;
    const { content, parentCommentId } = req.body;

    const post = await Post.findById(postId);
    if (!post) {
      res.status(404).json({
        success: false,
        error: '帖子不存在',
        message: '帖子已被删除或不存在',
      });
      return;
    }

    if (post.isLocked) {
      res.status(403).json({
        success: false,
        error: '帖子已锁定',
        message: '该帖子不允许评论',
      });
      return;
    }

    if (parentCommentId) {
      const parentComment = await Comment.findById(parentCommentId);
      if (!parentComment || parentComment.post.toString() !== postId) {
        res.status(404).json({
          success: false,
          error: '父评论不存在',
          message: '父评论不存在或不属于该帖子',
        });
        return;
      }
    }

    const comment = await (Comment.create as any)({
      content,
      author: req.user.id,
      post: postId,
      parentComment: parentCommentId || null,
    });

    await (comment as any).populate('author', 'username avatar');

    await Post.findByIdAndUpdate(postId, { $inc: { commentsCount: 1 } });

    if (parentCommentId) {
      await Comment.findByIdAndUpdate(
        parentCommentId,
        { $push: { replies: (comment as any)._id } }
      );
    }

    res.status(201).json({
      success: true,
      message: '评论成功',
      data: comment,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      error: '评论失败',
      message: '服务器错误，请稍后重试',
    });
  }
};

export const deleteComment = async (req: AuthRequest, res: Response): Promise<void> => {
  try {
    if (!req.user) {
      res.status(401).json({
        success: false,
        error: '未登录',
        message: '请先登录',
      });
      return;
    }

    const { id } = req.params;

    const comment = await Comment.findById(id);

    if (!comment) {
      res.status(404).json({
        success: false,
        error: '评论不存在',
        message: '评论已被删除或不存在',
      });
      return;
    }

    if (comment.author.toString() !== req.user.id && req.user.role !== 'admin') {
      res.status(403).json({
        success: false,
        error: '权限不足',
        message: '只能删除自己的评论',
      });
      return;
    }

    if (comment.parentComment) {
      await Comment.findByIdAndUpdate(
        comment.parentComment,
        { $pull: { replies: comment._id } }
      );
    }

    comment.isDeleted = true;
    await comment.save();

    await Post.findByIdAndUpdate(comment.post, { $inc: { commentsCount: -1 } });

    res.json({
      success: true,
      message: '删除成功',
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      error: '删除失败',
      message: '服务器错误，请稍后重试',
    });
  }
};

export const likeComment = async (req: AuthRequest, res: Response): Promise<void> => {
  try {
    if (!req.user) {
      res.status(401).json({
        success: false,
        error: '未登录',
        message: '请先登录',
      });
      return;
    }

    const { id } = req.params;

    const comment = await Comment.findById(id);

    if (!comment) {
      res.status(404).json({
        success: false,
        error: '评论不存在',
        message: '评论已被删除或不存在',
      });
      return;
    }

    const userId = req.user.id;
    const hasLiked = comment.likes.some((likeId: any) => likeId.toString() === userId);

    if (hasLiked) {
      await Comment.findByIdAndUpdate(id, { $pull: { likes: userId as any } });
    } else {
      await Comment.findByIdAndUpdate(id, { $addToSet: { likes: userId as any } });
    }

    res.json({
      success: true,
      message: hasLiked ? '取消点赞' : '点赞成功',
      data: { liked: !hasLiked },
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      error: '操作失败',
      message: '服务器错误，请稍后重试',
    });
  }
};

export const getComments = async (req: AuthRequest, res: Response): Promise<void> => {
  try {
    const { postId } = req.params;

    const comments = await Comment.find({ post: postId, parentComment: null, isDeleted: false })
      .sort({ createdAt: -1 })
      .populate('author', 'username avatar')
      .populate({
        path: 'replies',
        match: { isDeleted: false },
        populate: { path: 'author', select: 'username avatar' },
      })
      .lean();

    res.json({
      success: true,
      data: comments,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      error: '获取评论失败',
      message: '服务器错误，请稍后重试',
    });
  }
};

export const validateComment = [
  body('content')
    .trim()
    .isLength({ min: 1, max: 1000 })
    .withMessage('评论长度必须在1-1000个字符之间'),
];
