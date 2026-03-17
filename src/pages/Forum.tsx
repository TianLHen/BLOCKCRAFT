import React from 'react';
import { Link } from 'react-router-dom';
import { useForum } from '../hooks/useForum';
import { useAuthStore } from '../stores/useAuthStore';
import ForumTabs from '../components/forum/ForumTabs';
import PostCard from '../components/forum/PostCard';
import Pagination from '../components/forum/Pagination';
import PostCardSkeleton from '../components/common/PostCardSkeleton';
import EmptyState from '../components/common/EmptyState';

const Forum: React.FC = () => {
  const { isAuthenticated } = useAuthStore();
  const {
    posts,
    pagination,
    isLoading,
    error,
    params,
    setActiveTab,
    setCurrentPage,
    refetch,
  } = useForum();

  if (error) {
    return (
      <div className="min-h-screen py-8">
        <div className="max-w-7xl mx-auto px-4">
          <EmptyState
            icon="❌"
            title="加载失败"
            description="无法加载帖子列表，请稍后重试"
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
          <h1 className="font-pixel text-2xl md:text-3xl text-mc-diamond pixel-text mb-4">
            💬 社区论坛
          </h1>
          <p className="font-mono text-gray-400">
            与百万玩家一起讨论、分享、学习
          </p>
        </div>

        {/* Action Bar */}
        <div className="pixel-card p-4 mb-6 flex flex-col md:flex-row gap-4 items-center justify-between">
          <ForumTabs activeTab={params.category || 'all'} onTabChange={setActiveTab} />
          
          <div className="flex gap-3">
            <div className="relative">
              <input
                type="text"
                placeholder="搜索帖子..."
                className="bg-mc-stone border-2 border-black px-4 py-2 font-mono text-sm text-white placeholder-gray-400 w-48"
              />
              <span className="absolute right-3 top-1/2 transform -translate-y-1/2">🔍</span>
            </div>
            
            {isAuthenticated ? (
              <Link
                to="/create-post"
                className="pixel-btn bg-mc-grass text-white px-6 py-2 font-pixel text-xs hover:bg-mc-grass-dark"
              >
                + 发布新帖
              </Link>
            ) : (
              <Link
                to="/login"
                className="pixel-btn bg-mc-grass text-white px-6 py-2 font-pixel text-xs hover:bg-mc-grass-dark"
              >
                登录发布
              </Link>
            )}
          </div>
        </div>

        {/* Forum Posts */}
        <div className="space-y-4">
          {/* 加载骨架屏 */}
          {isLoading && posts.length === 0 && (
            Array.from({ length: 5 }).map((_, i) => (
              <PostCardSkeleton key={i} />
            ))
          )}
          
          {/* 帖子列表 */}
          {posts.map((post: any) => (
            <PostCard key={post.id || post._id} post={post} />
          ))}
        </div>

        {/* 空状态 */}
        {!isLoading && posts.length === 0 && (
          <EmptyState
            icon="📭"
            title="暂无帖子"
            description="来发布第一个帖子吧！"
            action={
              isAuthenticated
                ? (
                  <button 
                    onClick={() => (window.location.href = '/create-post')}
                    className="pixel-btn bg-mc-grass text-white px-6 py-2 font-pixel text-xs hover:bg-mc-grass-dark"
                  >
                    发布帖子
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

export default Forum;
