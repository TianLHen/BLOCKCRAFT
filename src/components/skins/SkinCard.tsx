import React from 'react';
import { Link } from 'react-router-dom';
import type { Skin } from '../../types';

interface SkinCardProps {
  skin: Skin;
}

const categoryColors: Record<string, string> = {
  warrior: 'bg-red-600',
  magic: 'bg-purple-600',
  animal: 'bg-green-600',
  anime: 'bg-pink-600',
  movie: 'bg-blue-600',
  game: 'bg-yellow-600',
  original: 'bg-mc-diamond',
};

const categoryLabels: Record<string, string> = {
  warrior: '战士',
  magic: '魔法',
  animal: '动物',
  anime: '动漫',
  movie: '影视',
  game: '游戏',
  original: '原创',
};

const SkinCard: React.FC<SkinCardProps> = ({ skin }) => {
  const categoryColor = categoryColors[skin.category] || 'bg-mc-stone-light';
  const categoryLabel = categoryLabels[skin.category] || skin.category;

  return (
    <Link
      to={`/skins/${skin.id || skin._id}`}
      className="pixel-card group overflow-hidden"
    >
      {/* Skin Preview */}
      <div className="aspect-square bg-mc-stone relative overflow-hidden">
        {skin.imageUrl ? (
          <img
            src={skin.imageUrl}
            alt={skin.name}
            className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-300"
          />
        ) : (
          <div className="w-full h-full flex items-center justify-center text-6xl">
            🎮
          </div>
        )}
        
        {/* Hover Overlay */}
        <div className="absolute inset-0 bg-black/50 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center">
          <span className="pixel-btn bg-mc-diamond text-mc-stone px-4 py-2 font-pixel text-xs">
            查看详情
          </span>
        </div>
        
        {/* Featured Badge */}
        {skin.isFeatured && (
          <div className="absolute top-2 left-2">
            <span className="bg-mc-gold px-2 py-1 font-pixel text-xs text-mc-stone border-2 border-black">
              ⭐ 精选
            </span>
          </div>
        )}
        
        {/* Category Badge */}
        <div className="absolute top-2 right-2">
          <span className={`${categoryColor} px-2 py-1 font-pixel text-xs text-white border-2 border-black`}>
            {categoryLabel}
          </span>
        </div>
      </div>
      
      {/* Skin Info */}
      <div className="p-4">
        <h3 className="font-mono text-white group-hover:text-mc-grass transition-colors mb-2 truncate">
          {skin.name}
        </h3>
        
        <div className="flex items-center gap-2 text-gray-400 text-xs mb-2">
          <span className="flex items-center gap-1">
            👤 {typeof skin.author === 'string' ? '用户' : skin.author?.username || '匿名'}
          </span>
        </div>
        
        <div className="flex items-center justify-between text-xs">
          <div className="flex items-center gap-3 text-gray-400">
            <span className="flex items-center gap-1">
              ❤️ {skin.likes?.length || 0}
            </span>
            <span className="flex items-center gap-1">
              ⬇️ {skin.downloads || 0}
            </span>
            <span className="flex items-center gap-1">
              👁️ {skin.views || 0}
            </span>
          </div>
        </div>
      </div>
    </Link>
  );
};

export default SkinCard;
