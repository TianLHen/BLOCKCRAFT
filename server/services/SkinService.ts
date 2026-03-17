import Skin, { ISkin } from '../models/Skin';
import { NotFoundError, BadRequestError } from '../utils/errors';

interface CreateSkinData {
  name: string;
  author: string;
  imageUrl: string;
  downloadUrl: string;
  description?: string;
  tags?: string[];
  category?: string;
}

interface UpdateSkinData {
  name?: string;
  description?: string;
  tags?: string[];
  category?: string;
  isRecent?: boolean;
}

class SkinService {
  /**
   * 创建皮肤
   */
  async createSkin(data: CreateSkinData): Promise<ISkin> {
    try {
      const skin = new Skin({
        name: data.name,
        author: data.author,
        imageUrl: data.imageUrl,
        downloadUrl: data.downloadUrl,
        description: data.description || '',
        tags: data.tags || [],
        category: data.category || 'character',
        downloads: 0,
        likes: [],
        isRecent: true,
      });

      await skin.save();
      return await skin.populate('author', 'username avatar');
    } catch (error) {
      if ((error as any).name === 'ValidationError') {
        throw new BadRequestError('皮肤数据验证失败');
      }
      throw error;
    }
  }

  /**
   * 获取皮肤列表
   */
  async getSkins(
    page: number = 1,
    limit: number = 12,
    category?: string,
    tag?: string,
    isRecent?: boolean
  ): Promise<{ skins: ISkin[]; total: number }> {
    const filter: any = {};
    
    if (category) {
      filter.category = category;
    }
    
    if (tag) {
      filter.tags = { $in: [tag] };
    }
    
    if (isRecent !== undefined) {
      filter.isRecent = isRecent;
    }

    const skip = (page - 1) * limit;

    const [skins, total] = await Promise.all([
      Skin.find(filter)
        .populate('author', 'username avatar')
        .sort({ isRecent: -1, createdAt: -1 })
        .skip(skip)
        .limit(limit),
      Skin.countDocuments(filter),
    ]);

    return { skins, total };
  }

  /**
   * 获取单个皮肤
   */
  async getSkinById(id: string): Promise<ISkin> {
    const skin = await Skin.findById(id).populate('author', 'username avatar');
    
    if (!skin) {
      throw new NotFoundError('皮肤不存在');
    }

    return skin;
  }

  /**
   * 更新皮肤
   */
  async updateSkin(
    id: string,
    data: UpdateSkinData,
    userId: string
  ): Promise<ISkin> {
    const skin = await Skin.findById(id);
    
    if (!skin) {
      throw new NotFoundError('皮肤不存在');
    }

    // 检查权限
    if (skin.author.toString() !== userId) {
      throw new BadRequestError('无权修改此皮肤');
    }

    if (data.name !== undefined) skin.name = data.name;
    if (data.description !== undefined) skin.description = data.description;
    if (data.tags !== undefined) skin.tags = data.tags;
    if (data.category !== undefined) skin.category = data.category as any;
    if (data.isRecent !== undefined) skin.isRecent = data.isRecent;

    await skin.save();
    return await skin.populate('author', 'username avatar');
  }

  /**
   * 删除皮肤
   */
  async deleteSkin(id: string, userId: string): Promise<void> {
    const skin = await Skin.findById(id);
    
    if (!skin) {
      throw new NotFoundError('皮肤不存在');
    }

    // 检查权限
    if (skin.author.toString() !== userId) {
      throw new BadRequestError('无权删除此皮肤');
    }

    await Skin.findByIdAndDelete(id);
  }

  /**
   * 增加下载量
   */
  async incrementDownloads(id: string): Promise<void> {
    const skin = await Skin.findById(id);
    
    if (!skin) {
      throw new NotFoundError('皮肤不存在');
    }

    skin.downloads += 1;
    await skin.save();
  }

  /**
   * 点赞皮肤
   */
  async toggleLike(id: string, userId: string): Promise<ISkin> {
    const skin = await Skin.findById(id);
    
    if (!skin) {
      throw new NotFoundError('皮肤不存在');
    }

    const likeIndex = skin.likes.indexOf(userId as any);
    
    if (likeIndex > -1) {
      // 取消点赞
      skin.likes.splice(likeIndex, 1);
    } else {
      // 点赞
      skin.likes.push(userId as any);
    }

    await skin.save();
    return await skin.populate('author', 'username avatar');
  }

  /**
   * 搜索皮肤
   */
  async searchSkins(
    query: string,
    page: number = 1,
    limit: number = 12
  ): Promise<{ skins: ISkin[]; total: number }> {
    const filter = {
      $or: [
        { name: { $regex: query, $options: 'i' } },
        { description: { $regex: query, $options: 'i' } },
        { tags: { $in: [new RegExp(query, 'i')] } },
      ],
    };

    const skip = (page - 1) * limit;

    const [skins, total] = await Promise.all([
      Skin.find(filter)
        .populate('author', 'username avatar')
        .sort({ createdAt: -1 })
        .skip(skip)
        .limit(limit),
      Skin.countDocuments(filter),
    ]);

    return { skins, total };
  }
}

export default new SkinService();
