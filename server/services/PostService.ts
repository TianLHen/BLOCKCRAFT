import Post, { IPost } from '../models/Post';
import { NotFoundError, BadRequestError } from '../utils/errors';

interface CreatePostData {
  author: string;
  title: string;
  content: string;
  category: string;
  tags?: string[];
}

interface UpdatePostData {
  title?: string;
  content?: string;
  category?: string;
  tags?: string[];
}

class PostService {
  /**
   * 创建帖子
   */
  async createPost(data: CreatePostData): Promise<IPost> {
    try {
      const post = new Post({
        author: data.author,
        title: data.title,
        content: data.content,
        category: data.category,
        tags: data.tags || [],
        likes: [],
        views: 0,
        commentCount: 0,
        isPinned: false,
        isLocked: false,
      });

      await post.save();
      return await post.populate('author', 'username avatar');
    } catch (error) {
      if ((error as any).name === 'ValidationError') {
        throw new BadRequestError('帖子数据验证失败');
      }
      throw error;
    }
  }

  /**
   * 获取帖子列表
   */
  async getPosts(
    page: number = 1,
    limit: number = 10,
    category?: string,
    tag?: string
  ): Promise<{ posts: IPost[]; total: number }> {
    const filter: any = {};
    
    if (category) {
      filter.category = category;
    }
    
    if (tag) {
      filter.tags = { $in: [tag] };
    }

    const skip = (page - 1) * limit;

    const [posts, total] = await Promise.all([
      Post.find(filter)
        .populate('author', 'username avatar')
        .sort({ isPinned: -1, createdAt: -1 })
        .skip(skip)
        .limit(limit),
      Post.countDocuments(filter),
    ]);

    return { posts, total };
  }

  /**
   * 获取单个帖子
   */
  async getPostById(id: string): Promise<IPost> {
    const post = await Post.findById(id).populate('author', 'username avatar');
    
    if (!post) {
      throw new NotFoundError('帖子不存在');
    }

    return post;
  }

  /**
   * 增加浏览量
   */
  async incrementViews(id: string): Promise<void> {
    const post = await Post.findById(id);
    
    if (!post) {
      throw new NotFoundError('帖子不存在');
    }

    post.views += 1;
    await post.save();
  }

  /**
   * 更新帖子
   */
  async updatePost(
    id: string,
    data: UpdatePostData,
    userId: string
  ): Promise<IPost> {
    const post = await Post.findById(id);
    
    if (!post) {
      throw new NotFoundError('帖子不存在');
    }

    // 检查权限
    if (post.author.toString() !== userId) {
      throw new BadRequestError('无权修改此帖子');
    }

    if (data.title !== undefined) post.title = data.title;
    if (data.content !== undefined) post.content = data.content;
    if (data.category !== undefined) post.category = data.category as any;
    if (data.tags !== undefined) post.tags = data.tags;

    await post.save();
    return await post.populate('author', 'username avatar');
  }

  /**
   * 删除帖子
   */
  async deletePost(id: string, userId: string): Promise<void> {
    const post = await Post.findById(id);
    
    if (!post) {
      throw new NotFoundError('帖子不存在');
    }

    // 检查权限
    if (post.author.toString() !== userId) {
      throw new BadRequestError('无权删除此帖子');
    }

    await Post.findByIdAndDelete(id);
  }

  /**
   * 点赞帖子
   */
  async toggleLike(id: string, userId: string): Promise<IPost> {
    const post = await Post.findById(id);
    
    if (!post) {
      throw new NotFoundError('帖子不存在');
    }

    const likeIndex = post.likes.indexOf(userId as any);
    
    if (likeIndex > -1) {
      // 取消点赞
      post.likes.splice(likeIndex, 1);
    } else {
      // 点赞
      post.likes.push(userId as any);
    }

    await post.save();
    return await post.populate('author', 'username avatar');
  }
}

export default new PostService();
