import { Response } from 'express';
import { body, validationResult, query } from 'express-validator';
import Skin from '../models/Skin';
import { AuthRequest } from '../middleware/auth';

export const getSkins = async (req: AuthRequest, res: Response): Promise<void> => {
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
    const limit = parseInt(req.query.limit as string) || 12;
    const category = req.query.category as string;
    const sortBy = req.query.sortBy as string || 'createdAt';
    const search = req.query.search as string;

    const query: any = { isApproved: true };

    if (category && category !== 'all') {
      query.category = category;
    }

    if (search) {
      query.$text = { $search: search };
    }

    let sort: any = {};
    if (sortBy === 'popular') {
      sort = { likes: -1, downloads: -1, createdAt: -1 };
    } else if (sortBy === 'downloads') {
      sort = { downloads: -1, createdAt: -1 };
    } else if (sortBy === 'likes') {
      sort = { likes: -1, createdAt: -1 };
    } else {
      sort = { isFeatured: -1, createdAt: -1 };
    }

    const skip = (page - 1) * limit;

    const [skins, total] = await Promise.all([
      Skin.find(query)
        .sort(sort)
        .skip(skip)
        .limit(limit)
        .populate('author', 'username avatar')
        .lean(),
      Skin.countDocuments(query),
    ]);

    const totalPages = Math.ceil(total / limit);

    res.json({
      success: true,
      data: {
        skins,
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
      error: '获取皮肤列表失败',
      message: '服务器错误，请稍后重试',
    });
  }
};

export const getSkin = async (req: AuthRequest, res: Response): Promise<void> => {
  try {
    const { id } = req.params;

    const skin = await Skin.findById(id)
      .populate('author', 'username avatar bio')
      .lean();

    if (!skin) {
      res.status(404).json({
        success: false,
        error: '皮肤不存在',
        message: '皮肤已被删除或不存在',
      });
      return;
    }

    await Skin.findByIdAndUpdate(id, { $inc: { views: 1 } });

    res.json({
      success: true,
      data: {
        ...skin,
        views: skin.views + 1,
      },
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      error: '获取皮肤详情失败',
      message: '服务器错误，请稍后重试',
    });
  }
};

export const uploadSkin = async (req: AuthRequest, res: Response): Promise<void> => {
  try {
    if (!req.user) {
      res.status(401).json({
        success: false,
        error: '未登录',
        message: '请先登录',
      });
      return;
    }

    if (!req.file) {
      res.status(400).json({
        success: false,
        error: '请上传皮肤文件',
        message: '请选择要上传的皮肤文件',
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

    const { name, description, category, tags } = req.body;

    const skin = await Skin.create({
      name,
      description: description || '',
      author: req.user.id,
      imageUrl: `/uploads/${req.file.filename}`,
      downloadUrl: `/uploads/${req.file.filename}`,
      category: category || 'original',
      tags: tags ? tags.split(',').map((t: string) => t.trim()) : [],
    });

    await skin.populate('author', 'username avatar');

    res.status(201).json({
      success: true,
      message: '上传成功',
      data: skin,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      error: '上传失败',
      message: '服务器错误，请稍后重试',
    });
  }
};

export const updateSkin = async (req: AuthRequest, res: Response): Promise<void> => {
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
    const { name, description, category, tags } = req.body;

    const skin = await Skin.findById(id);

    if (!skin) {
      res.status(404).json({
        success: false,
        error: '皮肤不存在',
        message: '皮肤已被删除或不存在',
      });
      return;
    }

    if (skin.author.toString() !== req.user.id && req.user.role !== 'admin') {
      res.status(403).json({
        success: false,
        error: '权限不足',
        message: '只能编辑自己的皮肤',
      });
      return;
    }

    const updatedSkin = await Skin.findByIdAndUpdate(
      id,
      {
        name,
        description,
        category,
        tags: tags ? tags.split(',').map((t: string) => t.trim()) : skin.tags,
      },
      { new: true, runValidators: true }
    ).populate('author', 'username avatar');

    res.json({
      success: true,
      message: '更新成功',
      data: updatedSkin,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      error: '更新失败',
      message: '服务器错误，请稍后重试',
    });
  }
};

export const deleteSkin = async (req: AuthRequest, res: Response): Promise<void> => {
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

    const skin = await Skin.findById(id);

    if (!skin) {
      res.status(404).json({
        success: false,
        error: '皮肤不存在',
        message: '皮肤已被删除或不存在',
      });
      return;
    }

    if (skin.author.toString() !== req.user.id && req.user.role !== 'admin') {
      res.status(403).json({
        success: false,
        error: '权限不足',
        message: '只能删除自己的皮肤',
      });
      return;
    }

    await Skin.findByIdAndDelete(id);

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

export const likeSkin = async (req: AuthRequest, res: Response): Promise<void> => {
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

    const skin = await Skin.findById(id);

    if (!skin) {
      res.status(404).json({
        success: false,
        error: '皮肤不存在',
        message: '皮肤已被删除或不存在',
      });
      return;
    }

    const userId = req.user.id;
    const hasLiked = skin.likes.includes(userId as any);

    if (hasLiked) {
      await Skin.findByIdAndUpdate(id, { $pull: { likes: userId } });
    } else {
      await Skin.findByIdAndUpdate(id, { $addToSet: { likes: userId } });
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

export const downloadSkin = async (req: AuthRequest, res: Response): Promise<void> => {
  try {
    const { id } = req.params;

    const skin = await Skin.findById(id);

    if (!skin) {
      res.status(404).json({
        success: false,
        error: '皮肤不存在',
        message: '皮肤已被删除或不存在',
      });
      return;
    }

    await Skin.findByIdAndUpdate(id, { $inc: { downloads: 1 } });

    res.json({
      success: true,
      message: '下载成功',
      data: {
        downloadUrl: skin.downloadUrl,
      },
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      error: '下载失败',
      message: '服务器错误，请稍后重试',
    });
  }
};

export const validateSkin = [
  body('name')
    .trim()
    .isLength({ min: 2, max: 50 })
    .withMessage('皮肤名称长度必须在2-50个字符之间'),
  body('description')
    .optional()
    .isLength({ max: 500 })
    .withMessage('描述最多500个字符'),
  body('category')
    .optional()
    .isIn(['warrior', 'magic', 'animal', 'anime', 'movie', 'game', 'original'])
    .withMessage('无效的分类'),
];

export const validateGetSkins = [
  query('page')
    .optional()
    .isInt({ min: 1 })
    .withMessage('页码必须大于0'),
  query('limit')
    .optional()
    .isInt({ min: 1, max: 50 })
    .withMessage('每页数量必须在1-50之间'),
];
