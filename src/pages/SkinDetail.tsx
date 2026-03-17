import React from 'react';
import { Link, useParams, useNavigate } from 'react-router-dom';
import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import { useAuthStore } from '../stores/useAuthStore';
import api from '../services/api';
import Button from '../components/common/Button';
import EmptyState from '../components/common/EmptyState';
import LoadingSpinner from '../components/common/LoadingSpinner';

const SkinDetail: React.FC = () => {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();
  const { isAuthenticated, user } = useAuthStore();
  const queryClient = useQueryClient();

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
    onSuccess: (response) => {
      if (response.data?.downloadUrl) {
        window.open(response.data.downloadUrl, '_blank');
      }
      queryClient.invalidateQueries({ queryKey: ['skin', id] });
    },
  });

  const deleteMutation = useMutation({
    mutationFn: () => api.deleteSkin(id!),
    onSuccess: () => {
      navigate('/skins');
    },
  });

  const handleLike = () => {
    if (isAuthenticated) {
      likeMutation.mutate();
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

  const isAuthor = user && skin && 
    (typeof skin.author === 'string' 
      ? skin.author === user.id 
      : skin.author.id === user.id || skin.author._id === user.id);
  
  const isAdmin = user?.role === 'admin';
  const canEdit = isAuthor || isAdmin;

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
            description="该皮肤可能已被删除或不存在"
            action={
              <button 
                onClick={() => navigate('/skins')}
                className="pixel-btn bg-mc-gold text-mc-stone px-6 py-2 font-pixel text-xs hover:bg-yellow-400"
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
          <div className="lg:col-span-2">
            <div className="pixel-card p-6">
              <div className="aspect-square bg-mc-stone border-4 border-black mb-6 relative overflow-hidden">
                {skin.imageUrl ? (
                  <img
                    src={skin.imageUrl}
                    alt={skin.name}
                    className="w-full h-full object-contain"
                  />
                ) : (
                  <div className="w-full h-full flex items-center justify-center text-9xl">
                    🎮
                  </div>
                )}
                
                {skin.isFeatured && (
                  <div className="absolute top-4 left-4">
                    <span className="bg-mc-gold px-3 py-2 font-pixel text-xs text-mc-stone border-2 border-black">
                      ⭐ 精选皮肤
                    </span>
                  </div>
                )}
              </div>

              <div className="mb-6">
                <div className="flex items-start justify-between mb-4">
                  <div>
                    <h1 className="font-pixel text-xl md:text-2xl text-white mb-2">
                      {skin.name}
                    </h1>
                    <div className="flex items-center gap-2">
                      <span className={`${categoryColor} px-2 py-1 font-pixel text-xs text-white border-2 border-black`}>
                        {categoryLabel}
                      </span>
                    </div>
                  </div>
                  
                  {canEdit && (
                    <div className="flex gap-2">
                      <Button
                        variant="secondary"
                        size="sm"
                        onClick={() => navigate(`/skins/${id}/edit`)}
                      >
                        编辑
                      </Button>
                      <Button
                        variant="danger"
                        size="sm"
                        onClick={handleDelete}
                        loading={deleteMutation.isPending}
                      >
                        删除
                      </Button>
                    </div>
                  )}
                </div>

                <div className="flex items-center gap-3">
                  <div className="w-12 h-12 bg-mc-stone border-4 border-black flex items-center justify-center text-xl">
                    {typeof skin.author === 'string' ? '🧑' : skin.author?.avatar || skin.author?.username?.[0]?.toUpperCase() || '🧑'}
                  </div>
                  <div>
                    <p className="font-mono text-white">
                      {typeof skin.author === 'string' ? '用户' : skin.author?.username || '匿名'}
                    </p>
                    <p className="font-mono text-xs text-gray-400">
                      {new Date(skin.createdAt).toLocaleDateString('zh-CN')} 上传
                    </p>
                  </div>
                </div>
              </div>

              {skin.description && (
                <div className="border-t-2 border-black pt-6 mb-6">
                  <h3 className="font-pixel text-sm text-mc-diamond pixel-text mb-4">
                    皮肤描述
                  </h3>
                  <p className="font-mono text-gray-300 whitespace-pre-wrap">
                    {skin.description}
                  </p>
                </div>
              )}

              {skin.tags && skin.tags.length > 0 && (
                <div className="border-t-2 border-black pt-6">
                  <h3 className="font-pixel text-sm text-mc-diamond pixel-text mb-4">
                    标签
                  </h3>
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
          </div>

          <div className="space-y-6">
            <div className="pixel-card p-6">
              <h3 className="font-pixel text-sm text-mc-gold pixel-text mb-6">
                操作
              </h3>
              
              <div className="space-y-4">
                <Button
                  className="w-full"
                  onClick={handleDownload}
                  loading={downloadMutation.isPending}
                >
                  ⬇️ 下载皮肤
                </Button>

                <Button
                  variant="secondary"
                  className="w-full"
                  onClick={handleLike}
                  loading={likeMutation.isPending}
                  disabled={!isAuthenticated}
                >
                  ❤️ {isAuthenticated ? '点赞' : '登录点赞'} ({skin.likes?.length || 0})
                </Button>
              </div>
            </div>

            <div className="pixel-card p-6">
              <h3 className="font-pixel text-sm text-mc-diamond pixel-text mb-6">
                统计
              </h3>
              
              <div className="space-y-4">
                <div className="flex items-center justify-between">
                  <span className="font-mono text-sm text-gray-400 flex items-center gap-2">
                    <span>❤️</span>
                    点赞
                  </span>
                  <span className="font-mono text-white">
                    {skin.likes?.length || 0}
                  </span>
                </div>
                
                <div className="flex items-center justify-between">
                  <span className="font-mono text-sm text-gray-400 flex items-center gap-2">
                    <span>⬇️</span>
                    下载
                  </span>
                  <span className="font-mono text-white">
                    {skin.downloads || 0}
                  </span>
                </div>
                
                <div className="flex items-center justify-between">
                  <span className="font-mono text-sm text-gray-400 flex items-center gap-2">
                    <span>👁️</span>
                    浏览
                  </span>
                  <span className="font-mono text-white">
                    {skin.views || 0}
                  </span>
                </div>
              </div>
            </div>

            <div className="pixel-card bg-mc-stone-light p-6">
              <p className="font-mono text-sm text-gray-400">
                💡 喜欢这个皮肤？别忘了点赞支持作者！
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default SkinDetail;
