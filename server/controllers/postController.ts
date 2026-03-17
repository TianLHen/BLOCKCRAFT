import { Response } from 'express';
import { body, validationResult, query } from 'express-validator';
import Post from '../models/Post';
import Comment from '../models/Comment';
import { AuthRequest } from '../middleware/auth';

export const getPosts = async (req: AuthRequest, res: Response): Promise<void> => {
  try {
    const errors = validationResult(req);
    if (!errors.isEmpty()) {
      res.status(400).json({
        success: false,
        error: '参数错误',
        details: errors.array(),
      });
      return;
    }

    const page = parseInt(req.query.page as string) || 1;
    const limit = parseInt(req.query.limit as string) || 10;
    const category = req.query.category as string;
    const sortBy = req.query.sortBy as string || 'createdAt';
    const search = req.query.search as string;

    const query: any = {};

    if (category && category !== 'all') {
      query.category = category;
    }

    if (search) {
      query.$text = { $search: search };
    }

    let sort: any = {};
    if (sortBy === 'hot') {
      sort = { likes: -1, views: -1, createdAt: -1 };
    } else if (sortBy === 'views') {
      sort = { views: -1, createdAt: -1 };
    } else {
      sort = { isPinned: -1, createdAt: -1 };
    }

    const skip = (page - 1) * limit;

    const [posts, total] = await Promise.all([
      Post.find(query)
        .sort(sort)
        .skip(skip)
        .limit(limit)
        .populate('author', 'username avatar')
        .lean(),
      Post.countDocuments(query),
    ]);

    const totalPages = Math.ceil(total / limit);

    res.json({
      success: true,
      data: {
        posts,
        pagination: {
          page,
          limit,
          total,
          totalPages,
          hasNext: page < totalPages,
          hasPrev: page > 1,
        },
      },
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      error: '获取帖子列表失败',
      message: '服务器错误，请稍后重试',
    });
  }
};

export const getPost = async (req: AuthRequest, res: Response): Promise<void> => {
  try {
    const { id } = req.params;

    const post = await Post.findById(id)
      .populate('author', 'username avatar bio')
      .lean();

    if (!post) {
      res.status(404).json({
        success: false,
        error: '帖子不存在',
        message: '帖子已被删除或不存在',
      });
      return;
    }

    await Post.findByIdAndUpdate(id, { $inc: { views: 1 } });

    const comments = await Comment.find({ post: id, parentComment: null, isDeleted: false })
      .sort({ createdAt: -1 })
      .populate('author', 'username avatar')
      .lean();

    res.json({
      success: true,
      data: {
        post: { ...post, views: post.views + 1 },
        comments,
      },
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      error: '获取帖子详情失败',
      message: '服务器错误，请稍后重试',
    });
  }
};

export const createPost = async (req: AuthRequest, res: Response): Promise<void> => {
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

    const { title, content, category, tags, images } = req.body;

    const post = await Post.create({
      title,
      content,
      author: req.user.id,
      category: category || 'discussion',
      tags: tags || [],
      images: images || [],
    });

    await post.populate('author', 'username avatar');

    res.status(201).json({
      success: true,
      message: '发布成功',
      data: post,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      error: '发布失败',
      message: '服务器错误，请稍后重试',
    });
  }
};

export const updatePost = async (req: AuthRequest, res: Response): Promise<void> => {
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
    const { title, content, category, tags, images } = req.body;

    const post = await Post.findById(id);

    if (!post) {
      res.status(404).json({
        success: false,
        error: '帖子不存在',
        message: '帖子已被删除或不存在',
      });
      return;
    }

    if (post.author.toString() !== req.user.id && req.user.role !== 'admin') {
      res.status(403).json({
        success: false,
        error: '权限不足',
        message: '只能编辑自己的帖子',
      });
      return;
    }

    const updatedPost = await Post.findByIdAndUpdate(
      id,
      { title, content, category, tags, images },
      { new: true, runValidators: true }
    ).populate('author', 'username avatar');

    res.json({
      success: true,
      message: '更新成功',
      data: updatedPost,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      error: '更新失败',
      message: '服务器错误，请稍后重试',
    });
  }
};

export const deletePost = async (req: AuthRequest, res: Response): Promise<void> => {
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

    const post = await Post.findById(id);

    if (!post) {
      res.status(404).json({
        success: false,
        error: '帖子不存在',
        message: '帖子已被删除或不存在',
      });
      return;
    }

    if (post.author.toString() !== req.user.id && req.user.role !== 'admin') {
      res.status(403).json({
        success: false,
        error: '权限不足',
        message: '只能删除自己的帖子',
      });
      return;
    }

    await Post.findByIdAndDelete(id);
    await Comment.deleteMany({ post: id });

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

export const likePost = async (req: AuthRequest, res: Response): Promise<void> => {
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

    const post = await Post.findById(id);

    if (!post) {
      res.status(404).json({
        success: false,
        error: '帖子不存在',
        message: '帖子已被删除或不存在',
      });
      return;
    }

    const userId = req.user.id;
    const hasLiked = post.likes.includes(userId as any);

    if (hasLiked) {
      await Post.findByIdAndUpdate(id, { $pull: { likes: userId } });
    } else {
      await Post.findByIdAndUpdate(id, { $addToSet: { likes: userId } });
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

export const validatePost = [
  body('title')
    .trim()
    .isLength({ min: 5, max: 100 })
    .withMessage('标题长度必须在5-100个字符之间'),
  body('content')
    .trim()
    .isLength({ min: 10 })
    .withMessage('内容至少10个字符'),
  body('category')
    .optional()
    .isIn(['discussion', 'tutorial', 'showcase', 'resource', 'help'])
    .withMessage('无效的分类'),
];

export const validateGetPosts = [
  query('page')
    .optional()
    .isInt({ min: 1 })
    .withMessage('页码必须大于0'),
  query('limit')
    .optional()
    .isInt({ min: 1, max: 50 })
    .withMessage('每页数量必须在1-50之间'),
];
