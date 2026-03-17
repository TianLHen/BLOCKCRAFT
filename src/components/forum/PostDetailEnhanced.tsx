import React, { useState, useEffect } from 'react';
import { Link, useParams, useNavigate } from 'react-router-dom';
import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import { useAuthStore } from '../../stores/useAuthStore';
import { useUIStore } from '../../stores/useUIStore';
import api from '../../services/api';
import ShareButton from '../common/ShareButton';
import LazyImage from '../common/LazyImage';
import LoadingSpinner from '../common/LoadingSpinner';
import EmptyState from '../common/EmptyState';

const PostDetailEnhanced: React.FC = () => {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();
  const { isAuthenticated, user } = useAuthStore();
  const { showToast } = useUIStore();
  const queryClient = useQueryClient();
  
  const [commentText, setCommentText] = useState('');
  const [hasScrolled, setHasScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setHasScrolled(window.scrollY > 300);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const { data: postData, isLoading: postLoading, error: postError } = useQuery({
    queryKey: ['post', id],
    queryFn: () => api.getPost(id!),
    enabled: !!id,
  });

  const post = postData?.data;
  const comments = (post as any)?.comments || [];

  const commentMutation = useMutation({
    mutationFn: (content: string) => api.createComment(id!, { content }),
    onSuccess: () => {
      setCommentText('');
      queryClient.invalidateQueries({ queryKey: ['post', id] });
      showToast('评论发表成功！', 'success');
    },
  });

  const likeMutation = useMutation({
    mutationFn: () => api.toggleLikePost(id!),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['post', id] });
    },
  });

  const deleteMutation = useMutation({
    mutationFn: () => api.deletePost(id!),
    onSuccess: () => {
      showToast('帖子已删除', 'success');
      navigate('/forum');
    },
  });

  const handleSubmitComment = (e: React.FormEvent) => {
    e.preventDefault();
    if (commentText.trim()) {
      commentMutation.mutate(commentText.trim());
    }
  };

  const handleLike = () => {
    if (isAuthenticated) {
      likeMutation.mutate();
    } else {
      showToast('请先登录', 'warning');
    }
  };

  const handleDelete = () => {
    if (window.confirm('确定要删除这个帖子吗？')) {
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

  if (postLoading) {
    return (
      <div className="min-h-screen py-8">
        <div className="max-w-4xl mx-auto px-4">
          <div className="flex items-center justify-center min-h-[60vh]">
            <LoadingSpinner size="lg" />
          </div>
        </div>
      </div>
    );
  }

  if (postError || !post) {
    return (
      <div className="min-h-screen py-8">
        <div className="max-w-4xl mx-auto px-4">
          <EmptyState
            icon="❌"
            title="帖子不存在"
            description="该帖子可能已被删除"
            action={
              <button 
                onClick={() => navigate('/forum')}
                className="pixel-btn bg-mc-diamond text-mc-stone px-6 py-2 font-pixel text-xs"
              >
                返回论坛
              </button>
            }
          />
        </div>
      </div>
    );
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

  const categoryColor = categoryColors[post.category] || 'bg-mc-stone-light';
  const categoryLabel = categoryLabels[post.category] || post.category;

  return (
    <div className="min-h-screen py-8">
      <div className="max-w-4xl mx-auto px-4">
        <div className="mb-6">
          <Link
            to="/forum"
            className="font-mono text-mc-diamond hover:text-mc-grass flex items-center gap-2"
          >
            ← 返回论坛
          </Link>
        </div>

        <article className="pixel-card p-6 mb-6">
          <div className="mb-6">
            <div className="flex flex-wrap items-center gap-2 mb-4">
              <span className={`${categoryColor} px-2 py-1 font-pixel text-xs text-mc-stone border-2 border-black`}>
                {categoryLabel}
              </span>
            </div>
            
            <h1 className="font-pixel text-xl md:text-2xl text-white mb-4">
              {post.title}
            </h1>

            <div className="border-t-2 border-black pt-6 mb-6">
              <div className="font-mono text-white whitespace-pre-wrap">
                {post.content}
              </div>
            </div>

            {post.images && post.images.length > 0 && (
              <div className="mb-6">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  {post.images.map((image: string, index: number) => (
                    <LazyImage
                      key={index}
                      src={image}
                      alt={`图片 ${index + 1}`}
                      className="w-full h-48"
                    />
                  ))}
                </div>
              </div>
            )}

            <div className="border-t-2 border-black pt-6 flex items-center justify-between flex-wrap gap-4">
              <div className="flex items-center gap-6">
                <button
                  onClick={handleLike}
                  disabled={!isAuthenticated || likeMutation.isPending}
                  className={`flex items-center gap-2 font-mono text-sm ${
                    isAuthenticated ? 'text-mc-redstone' : 'text-gray-500'
                  }`}
                >
                  <span className="text-xl">❤️</span>
                  <span>{post.likes?.length || 0}</span>
                </button>
                
                <div className="flex items-center gap-2 font-mono text-sm text-gray-400">
                  <span className="text-xl">👁️</span>
                  <span>{post.views || 0}</span>
                </div>
              </div>

              <div className="flex items-center gap-2">
                <button
                  onClick={handleBookmark}
                  className="pixel-btn bg-mc-stone-light text-white px-4 py-2 font-pixel text-xs"
                >
                  ⭐ 收藏
                </button>
                <ShareButton title={post.title} />
                <button
                  onClick={handleReport}
                  className="pixel-btn bg-mc-stone-light text-white px-4 py-2 font-pixel text-xs"
                >
                  🚩 举报
                </button>
              </div>
            </div>
          </div>
        </article>

        <section className="pixel-card p-6">
          <h2 className="font-pixel text-lg text-white mb-6">
            💬 评论 ({comments.length || 0})
          </h2>

          {isAuthenticated ? (
            <form onSubmit={handleSubmitComment} className="mb-8">
              <textarea
                value={commentText}
                onChange={(e) => setCommentText(e.target.value)}
                placeholder="写下你的评论..."
                className="w-full bg-mc-stone border-2 border-black px-4 py-3 font-mono text-sm text-white placeholder-gray-400 min-h-[120px]"
                required
              />
              <div className="mt-4 flex justify-end">
                <button
                  type="submit"
                  disabled={!commentText.trim() || commentMutation.isPending}
                  className="pixel-btn bg-mc-grass text-white px-6 py-2 font-pixel text-xs disabled:opacity-50"
                >
                  {commentMutation.isPending ? '发表中...' : '发表评论'}
                </button>
              </div>
            </form>
          ) : (
            <div className="pixel-card bg-mc-stone-light p-6 mb-8 text-center">
              <p className="font-mono text-gray-400 mb-4">
                登录后才能发表评论
              </p>
              <Link
                to="/login"
                className="pixel-btn bg-mc-grass text-white px-6 py-2 font-pixel text-xs inline-block"
              >
                去登录
              </Link>
            </div>
          )}

          <div className="space-y-4">
            {comments.length === 0 ? (
              <div className="text-center py-8">
                <p className="font-mono text-gray-400">
                  暂无评论，来发表第一条评论吧！
                </p>
              </div>
            ) : (
              comments.map((comment: any) => (
                <div key={comment.id || comment._id} className="pixel-card p-4">
                  <div className="flex items-start gap-3">
                    <div className="w-10 h-10 bg-mc-stone border-2 border-black flex items-center justify-center text-lg">
                      🧑
                    </div>
                    <div className="flex-1">
                      <div className="flex items-center gap-2 mb-2">
                        <span className="font-mono text-sm text-white">
                          {typeof comment.author === 'string' ? '用户' : comment.author?.username || '匿名'}
                        </span>
                      </div>
                      <p className="font-mono text-sm text-gray-300">
                        {comment.content}
                      </p>
                    </div>
                  </div>
                </div>
              ))
            )}
          </div>
        </section>
      </div>

      {hasScrolled && (
        <button
          onClick={scrollToTop}
          className="fixed bottom-8 right-8 pixel-btn bg-mc-diamond text-mc-stone w-12 h-12 flex items-center justify-center text-xl z-50"
        >
          ↑
        </button>
      )}
    </div>
  );
};

export default PostDetailEnhanced;
