import React from 'react';
import { Link, useParams, useNavigate } from 'react-router-dom';
import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import { useAuthStore } from '../../stores/useAuthStore';
import { useUIStore } from '../../stores/useUIStore';
import api from '../../services/api';
import ShareButton from '../common/ShareButton';
import LazyImage from '../common/LazyImage';
import LoadingSpinner from '../common/LoadingSpinner';
import EmptyState from '../common/EmptyState';

const SkinDetailEnhanced: React.FC = () => {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();
  const { isAuthenticated, user } = useAuthStore();
  const { showToast } = useUIStore();
  const queryClient = useQueryClient();

  const relatedSkins = [
    { id: '1', name: '钻石战士2', likes: 456, emoji: '⚔️' },
    { id: '2', name: '暗影刺客', likes: 321, emoji: '🗡️' },
    { id: '3', name: '魔法学徒', likes: 289, emoji: '🧙' },
    { id: '4', name: '精灵射手', likes: 198, emoji: '🏹' },
  ];

  const { data: skinData, isLoading: skinLoading, error: skinError } = useQuery({
    queryKey: ['skin', id],
    queryFn: () => api.getSkin(id!),
    enabled: !!id,
  });

  const skin = skinData?.data;

  const likeMutation = useMutation({
    mutationFn: () => api.toggleLikeSkin(id!),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['skin', id] });
    },
  });

  const downloadMutation = useMutation({
    mutationFn: () => api.downloadSkin(id!),
    onSuccess: () => {
      showToast('下载开始！', 'success');
    },
  });

  const deleteMutation = useMutation({
    mutationFn: () => api.deleteSkin(id!),
    onSuccess: () => {
      showToast('皮肤已删除', 'success');
      navigate('/skins');
    },
  });

  const handleLike = () => {
    if (isAuthenticated) {
      likeMutation.mutate();
    } else {
      showToast('请先登录', 'warning');
    }
  };

  const handleDownload = () => {
    downloadMutation.mutate();
  };

  const handleDelete = () => {
    if (window.confirm('确定要删除这个皮肤吗？')) {
      deleteMutation.mutate();
    }
  };

  const handleBookmark = () => {
    if (isAuthenticated) {
      showToast('已添加到收藏夹！', 'success');
    } else {
      showToast('请先登录', 'warning');
    }
  };

  const handleReport = () => {
    if (isAuthenticated) {
      showToast('举报已提交', 'success');
    } else {
      showToast('请先登录', 'warning');
    }
  };

  if (skinLoading) {
    return (
      <div className="min-h-screen py-8">
        <div className="max-w-6xl mx-auto px-4">
          <div className="flex items-center justify-center min-h-[60vh]">
            <LoadingSpinner size="lg" />
          </div>
        </div>
      </div>
    );
  }

  if (skinError || !skin) {
    return (
      <div className="min-h-screen py-8">
        <div className="max-w-6xl mx-auto px-4">
          <EmptyState
            icon="❌"
            title="皮肤不存在"
            description="该皮肤可能已被删除"
            action={
              <button 
                onClick={() => navigate('/skins')}
                className="pixel-btn bg-mc-gold text-mc-stone px-6 py-2 font-pixel text-xs"
              >
                返回皮肤库
              </button>
            }
          />
        </div>
      </div>
    );
  }

  const categoryColors: Record<string, string> = {
    warrior: 'bg-mc-redstone',
    magic: 'bg-mc-diamond',
    animal: 'bg-mc-grass',
    anime: 'bg-pink-500',
    movie: 'bg-purple-500',
    game: 'bg-mc-gold',
    original: 'bg-orange-500',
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

  const categoryColor = categoryColors[skin.category] || 'bg-mc-stone-light';
  const categoryLabel = categoryLabels[skin.category] || skin.category;

  return (
    <div className="min-h-screen py-8">
      <div className="max-w-6xl mx-auto px-4">
        <div className="mb-6">
          <Link
            to="/skins"
            className="font-mono text-mc-gold hover:text-yellow-400 flex items-center gap-2"
          >
            ← 返回皮肤库
          </Link>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          <div className="lg:col-span-1">
            <div className="pixel-card p-6 sticky top-24">
              <div className="aspect-square bg-mc-stone border-4 border-black mb-4 flex items-center justify-center">
                {skin.imageUrl ? (
                  <LazyImage
                    src={skin.imageUrl}
                    alt={skin.name}
                    className="w-full h-full"
                  />
                ) : (
                  <div className="text-8xl">🎭</div>
                )}
              </div>

              <div className="flex flex-wrap gap-2 mb-4">
                <span className={`${categoryColor} px-2 py-1 font-pixel text-xs text-mc-stone border-2 border-black`}>
                  {categoryLabel}
                </span>
              </div>

              <div className="space-y-3">
                <button
                  onClick={handleDownload}
                  disabled={downloadMutation.isPending}
                  className="w-full pixel-btn bg-mc-grass text-white px-6 py-3 font-pixel text-sm disabled:opacity-50 flex items-center justify-center gap-2"
                >
                  <span>⬇️</span>
                  <span>{downloadMutation.isPending ? '下载中...' : '下载皮肤'}</span>
                </button>

                <div className="flex gap-3">
                  <button
                    onClick={handleLike}
                    disabled={likeMutation.isPending}
                    className="flex-1 pixel-btn bg-mc-stone-light text-white px-4 py-2 font-pixel text-xs disabled:opacity-50"
                  >
                    🤍 {skin.likes?.length || 0}
                  </button>
                  
                  <button
                    onClick={handleBookmark}
                    className="flex-1 pixel-btn bg-mc-stone-light text-white px-4 py-2 font-pixel text-xs"
                  >
                    ⭐
                  </button>
                  
                  <ShareButton title={skin.name} />
                </div>
              </div>

              <div className="grid grid-cols-3 gap-2 mt-6 pt-4 border-t-2 border-black">
                <div className="text-center">
                  <div className="font-pixel text-lg text-white">{skin.downloads || 0}</div>
                  <div className="font-mono text-xs text-gray-500">下载</div>
                </div>
                <div className="text-center">
                  <div className="font-pixel text-lg text-white">{skin.views || 0}</div>
                  <div className="font-mono text-xs text-gray-500">浏览</div>
                </div>
                <div className="text-center">
                  <div className="font-pixel text-lg text-white">{skin.likes?.length || 0}</div>
                  <div className="font-mono text-xs text-gray-500">点赞</div>
                </div>
              </div>
            </div>
          </div>

          <div className="lg:col-span-2 space-y-6">
            <div className="pixel-card p-6">
              <h1 className="font-pixel text-2xl text-white mb-2">
                {skin.name}
              </h1>
              <div className="flex items-center gap-3 mb-4">
                <Link
                  to={`/profile/${
                    typeof skin.author === 'string' ? 'user' : skin.author?.username
                  }`}
                  className="flex items-center gap-2"
                >
                  <div className="w-8 h-8 bg-mc-stone border-2 border-black flex items-center justify-center text-sm">
                    🧑
                  </div>
                  <span className="font-mono text-sm text-white">
                    {typeof skin.author === 'string' ? '用户' : skin.author?.username || '匿名'}
                  </span>
                </Link>
              </div>

              {skin.description && (
                <div className="border-t-2 border-black pt-4">
                  <h3 className="font-pixel text-sm text-white mb-2">📝 描述</h3>
                  <p className="font-mono text-sm text-gray-300">
                    {skin.description}
                  </p>
                </div>
              )}

              {skin.tags && skin.tags.length > 0 && (
                <div className="border-t-2 border-black pt-4">
                  <h3 className="font-pixel text-sm text-white mb-3">🏷️ 标签</h3>
                  <div className="flex flex-wrap gap-2">
                    {skin.tags.map((tag: string) => (
                      <span
                        key={tag}
                        className="bg-mc-stone-light px-3 py-1 font-mono text-xs text-gray-300 border-2 border-black"
                      >
                        #{tag}
                      </span>
                    ))}
                  </div>
                </div>
              )}
            </div>

            <div className="pixel-card p-6">
              <h3 className="font-pixel text-lg text-white mb-4">📖 使用教程</h3>
              <div className="space-y-4">
                <div className="pixel-card-sm bg-mc-stone p-4">
                  <div className="flex items-start gap-3">
                    <div className="w-8 h-8 bg-mc-grass border-2 border-black flex items-center justify-center text-white font-pixel text-sm">
                      1
                    </div>
                    <div>
                      <h4 className="font-pixel text-sm text-white mb-1">下载皮肤</h4>
                      <p className="font-mono text-xs text-gray-400">
                        点击上方的下载按钮保存皮肤
                      </p>
                    </div>
                  </div>
                </div>
                <div className="pixel-card-sm bg-mc-stone p-4">
                  <div className="flex items-start gap-3">
                    <div className="w-8 h-8 bg-mc-diamond border-2 border-black flex items-center justify-center text-mc-stone font-pixel text-sm">
                      2
                    </div>
                    <div>
                      <h4 className="font-pixel text-sm text-white mb-1">打开 Minecraft</h4>
                      <p className="font-mono text-xs text-gray-400">
                        启动游戏客户端
                      </p>
                    </div>
                  </div>
                </div>
                <div className="pixel-card-sm bg-mc-stone p-4">
                  <div className="flex items-start gap-3">
                    <div className="w-8 h-8 bg-mc-gold border-2 border-black flex items-center justify-center text-mc-stone font-pixel text-sm">
                      3
                    </div>
                    <div>
                      <h4 className="font-pixel text-sm text-white mb-1">更换皮肤</h4>
                      <p className="font-mono text-xs text-gray-400">
                        在启动器或官网上传皮肤
                      </p>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            <div className="pixel-card p-6">
              <div className="flex items-center justify-between mb-6">
                <h3 className="font-pixel text-lg text-white">🎮 相关推荐</h3>
                <Link
                  to="/skins"
                  className="font-mono text-sm text-mc-gold"
                >
                  查看更多 →
                </Link>
              </div>
              <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                {relatedSkins.map((relatedSkin) => (
                  <Link
                    key={relatedSkin.id}
                    to={`/skins/${relatedSkin.id}`}
                    className="pixel-card-sm p-4 text-center hover:bg-mc-stone-light"
                  >
                    <div className="w-16 h-16 mx-auto bg-mc-stone border-2 border-black mb-3 flex items-center justify-center text-3xl">
                      {relatedSkin.emoji}
                    </div>
                    <h4 className="font-mono text-xs text-white mb-1 truncate">
                      {relatedSkin.name}
                    </h4>
                    <div className="font-mono text-xs text-gray-500">
                      ❤️ {relatedSkin.likes}
                    </div>
                  </Link>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default SkinDetailEnhanced;
