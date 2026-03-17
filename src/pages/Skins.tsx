import React from 'react';
import { Link } from 'react-router-dom';
import { useSkins } from '../hooks/useSkins';
import { useAuthStore } from '../stores/useAuthStore';
import SkinTabs from '../components/skins/SkinTabs';
import SkinCard from '../components/skins/SkinCard';
import Pagination from '../components/forum/Pagination';
import EmptyState from '../components/common/EmptyState';

const Skins: React.FC = () => {
  const { isAuthenticated } = useAuthStore();
  const {
    skins,
    pagination,
    isLoading,
    error,
    params,
    setActiveTab,
    setCurrentPage,
    refetch,
  } = useSkins();

  if (error) {
    return (
      <div className="min-h-screen py-8">
        <div className="max-w-7xl mx-auto px-4">
          <EmptyState
            icon="❌"
            title="加载失败"
            description="无法加载皮肤列表，请稍后重试"
            action={
              <button 
                onClick={() => refetch()}
                className="pixel-btn bg-mc-diamond text-mc-stone px-6 py-2 font-pixel text-xs hover:bg-cyan-400"
              >
                重试
              </button>
            }
          />
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen py-8">
      <div className="max-w-7xl mx-auto px-4">
        {/* Page Header */}
        <div className="mb-8">
          <h1 className="font-pixel text-2xl md:text-3xl text-mc-gold pixel-text mb-4">
            🎭 皮肤库
          </h1>
          <p className="font-mono text-gray-400">
            发现和下载精美皮肤，打造你的独特形象
          </p>
        </div>

        {/* Action Bar */}
        <div className="pixel-card p-4 mb-6 flex flex-col md:flex-row gap-4 items-center justify-between">
          <SkinTabs activeTab={params.category || 'all'} onTabChange={setActiveTab} />
          
          <div className="flex gap-3">
            <div className="relative">
              <input
                type="text"
                placeholder="搜索皮肤..."
                className="bg-mc-stone border-2 border-black px-4 py-2 font-mono text-sm text-white placeholder-gray-400 w-48"
              />
              <span className="absolute right-3 top-1/2 transform -translate-y-1/2">🔍</span>
            </div>
            
            {isAuthenticated ? (
              <Link
                to="/upload-skin"
                className="pixel-btn bg-mc-grass text-white px-6 py-2 font-pixel text-xs hover:bg-mc-grass-dark"
              >
                + 上传皮肤
              </Link>
            ) : (
              <Link
                to="/login"
                className="pixel-btn bg-mc-grass text-white px-6 py-2 font-pixel text-xs hover:bg-mc-grass-dark"
              >
                登录上传
              </Link>
            )}
          </div>
        </div>

        {/* Upload Skin CTA */}
        <div className="pixel-card bg-gradient-to-r from-mc-grass to-mc-grass-dark p-6 mb-8">
          <div className="flex flex-col md:flex-row items-center justify-between gap-4">
            <div>
              <h3 className="font-pixel text-sm text-white pixel-text mb-2">
                ✨ 有创意？分享你的皮肤！
              </h3>
              <p className="font-mono text-sm text-gray-200">
                上传你的原创皮肤，让百万玩家使用
              </p>
            </div>
            {isAuthenticated ? (
              <Link
                to="/upload-skin"
                className="pixel-btn bg-mc-stone text-white px-8 py-3 font-pixel text-xs hover:bg-mc-stone-light"
              >
                上传皮肤 🎨
              </Link>
            ) : (
              <Link
                to="/login"
                className="pixel-btn bg-mc-stone text-white px-8 py-3 font-pixel text-xs hover:bg-mc-stone-light"
              >
                登录上传 🎨
              </Link>
            )}
          </div>
        </div>

        {/* Skin Grid */}
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
          {/* 加载状态 */}
          {isLoading && skins.length === 0 && (
            Array.from({ length: 8 }).map((_, i) => (
              <div key={i} className="pixel-card">
                <div className="aspect-square bg-mc-stone animate-pulse" />
                <div className="p-4 space-y-2">
                  <div className="h-4 bg-mc-stone-light rounded animate-pulse" />
                  <div className="h-3 bg-mc-stone-light rounded w-1/2 animate-pulse" />
                </div>
              </div>
            ))
          )}
          
          {/* 皮肤列表 */}
          {skins.map((skin: any) => (
            <SkinCard key={skin.id || skin._id} skin={skin} />
          ))}
        </div>

        {/* 空状态 */}
        {!isLoading && skins.length === 0 && (
          <div className="py-12">
            <EmptyState
              icon="🎨"
              title="暂无皮肤"
              description="来上传第一个皮肤吧！"
              action={
                isAuthenticated
                  ? (
                    <button 
                      onClick={() => (window.location.href = '/upload-skin')}
                      className="pixel-btn bg-mc-grass text-white px-6 py-2 font-pixel text-xs hover:bg-mc-grass-dark"
                    >
                      上传皮肤
                    </button>
                  )
                  : (
                    <button 
                      onClick={() => (window.location.href = '/login')}
                      className="pixel-btn bg-mc-grass text-white px-6 py-2 font-pixel text-xs hover:bg-mc-grass-dark"
                    >
                      去登录
                    </button>
                  )
              }
            />
          </div>
        )}

        {/* Pagination */}
        {!isLoading && pagination && pagination.totalPages > 1 && (
          <div className="mt-8">
            <Pagination
              currentPage={pagination.page}
              totalPages={pagination.totalPages}
              onPageChange={setCurrentPage}
            />
          </div>
        )}
      </div>
    </div>
  );
};

export default Skins;
