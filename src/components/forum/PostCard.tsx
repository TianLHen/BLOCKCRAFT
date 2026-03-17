import React from 'react';
import { Link } from 'react-router-dom';
import type { Post } from '../../types';

interface PostCardProps {
  post: Post;
}

const categoryColors: Record<string, string> = {
  discussion: 'bg-mc-grass',
  tutorial: 'bg-mc-diamond',
  showcase: 'bg-mc-gold',
  resource: 'bg-mc-redstone',
  help: 'bg-purple-500',
};

const categoryLabels: Record<string, string> = {
  discussion: '讨论',
  tutorial: '教程',
  showcase: '展示',
  resource: '资源',
  help: '求助',
};

const PostCard: React.FC<PostCardProps> = ({ post }) => {
  const categoryColor = categoryColors[post.category] || 'bg-mc-stone-light';
  const categoryLabel = categoryLabels[post.category] || post.category;

  return (
    <Link
      to={`/forum/${post.id || post._id}`}
      className="pixel-card p-5 hover:bg-mc-stone-light transition-colors group block"
    >
      <div className="flex flex-col md:flex-row gap-4">
        {/* Avatar */}
        <div className="flex-shrink-0">
          <div className="w-14 h-14 bg-mc-stone border-4 border-black flex items-center justify-center text-2xl">
            {post.author?.avatar || (typeof post.author === 'string' ? '🧑' : post.author?.username?.[0]?.toUpperCase() || '🧑')}
          </div>
        </div>

        {/* Content */}
        <div className="flex-1 min-w-0">
          <div className="flex flex-wrap items-center gap-2 mb-2">
            {post.isPinned && (
              <span className="bg-mc-redstone px-2 py-1 font-pixel text-xs text-white border-2 border-black">
                📌 置顶
              </span>
            )}
            {post.isEssence && (
              <span className="bg-mc-gold px-2 py-1 font-pixel text-xs text-mc-stone border-2 border-black">
                ⭐ 精华
              </span>
            )}
            <span className={`${categoryColor} px-2 py-1 font-pixel text-xs text-mc-stone border-2 border-black`}>
              {categoryLabel}
            </span>
          </div>
          <h3 className="font-mono text-lg text-white group-hover:text-mc-grass transition-colors mb-2">
            {post.title}
          </h3>
          <div className="flex flex-wrap items-center gap-4 font-mono text-sm text-gray-400">
            <span className="flex items-center gap-1">
              <span>👤</span>
              {typeof post.author === 'string' ? '用户' : post.author?.username || '匿名'}
            </span>
            <span className="flex items-center gap-1">
              <span>💬</span>
              {post.commentsCount || 0}
            </span>
            <span className="flex items-center gap-1">
              <span>👁️</span>
              {post.views || 0}
            </span>
            <span className="flex items-center gap-1">
              <span>❤️</span>
              {post.likes?.length || 0}
            </span>
            <span>
              {new Date(post.createdAt).toLocaleDateString('zh-CN')}
            </span>
          </div>
        </div>

        {/* Arrow */}
        <div className="flex-shrink-0 flex items-center justify-center text-mc-grass text-2xl group-hover:translate-x-2 transition-transform">
          →
        </div>
      </div>
    </Link>
  );
};

export default PostCard;
