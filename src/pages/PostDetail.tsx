import React, { useState } from 'react';
import { Link, useParams, useNavigate } from 'react-router-dom';
import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import { useAuthStore } from '../stores/useAuthStore';
import api from '../services/api';
import Button from '../components/common/Button';
import FormField from '../components/common/FormField';
import EmptyState from '../components/common/EmptyState';
import LoadingSpinner from '../components/common/LoadingSpinner';

const PostDetail: React.FC = () => {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();
  const { isAuthenticated, user } = useAuthStore();
  const queryClient = useQueryClient();
  
  const [commentText, setCommentText] = useState('');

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
    }
  };

  const handleDelete = () => {
    if (window.confirm('确定要删除这个帖子吗？')) {
      deleteMutation.mutate();
    }
  };

  const isAuthor = user && post && 
    (typeof post.author === 'string' 
      ? post.author === user.id 
      : post.author.id === user.id || post.author._id === user.id);
  
  const isAdmin = user?.role === 'admin';
  const canEdit = isAuthor || isAdmin;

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
            description="该帖子可能已被删除或不存在"
            action={
              <button 
                onClick={() => navigate('/forum')}
                className="pixel-btn bg-mc-diamond text-mc-stone px-6 py-2 font-pixel text-xs hover:bg-cyan-400"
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
            
            <h1 className="font-pixel text-xl md:text-2xl text-white mb-4">
              {post.title}
            </h1>

            <div className="flex items-center justify-between flex-wrap gap-4">
              <div className="flex items-center gap-3">
                <div className="w-12 h-12 bg-mc-stone border-4 border-black flex items-center justify-center text-xl">
                  {typeof post.author === 'string' ? '🧑' : post.author?.avatar || post.author?.username?.[0]?.toUpperCase() || '🧑'}
                </div>
                <div>
                  <p className="font-mono text-white">
                    {typeof post.author === 'string' ? '用户' : post.author?.username || '匿名'}
                  </p>
                  <p className="font-mono text-xs text-gray-400">
                    {new Date(post.createdAt).toLocaleString('zh-CN')}
                  </p>
                </div>
              </div>

              <div className="flex items-center gap-2">
                {canEdit && (
                  <>
                    <Button
                      variant="secondary"
                      size="sm"
                      onClick={() => navigate(`/forum/${id}/edit`)}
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
                  </>
                )}
              </div>
            </div>
          </div>

          <div className="border-t-2 border-black pt-6 mb-6">
            <div className="font-mono text-white whitespace-pre-wrap">
              {post.content}
            </div>
          </div>

          {post.tags && post.tags.length > 0 && (
            <div className="flex flex-wrap gap-2 mb-6">
              {post.tags.map((tag: string) => (
                <span
                  key={tag}
                  className="bg-mc-stone-light px-3 py-1 font-mono text-xs text-gray-300 border-2 border-black"
                >
                  #{tag}
                </span>
              ))}
            </div>
          )}

          <div className="border-t-2 border-black pt-6 flex items-center gap-6">
            <button
              onClick={handleLike}
              disabled={!isAuthenticated || likeMutation.isPending}
              className={`flex items-center gap-2 font-mono text-sm transition-colors ${
                isAuthenticated
                  ? 'text-mc-redstone hover:text-red-400'
                  : 'text-gray-500 cursor-not-allowed'
              }`}
            >
              <span className="text-xl">❤️</span>
              <span>{post.likes?.length || 0}</span>
            </button>
            
            <div className="flex items-center gap-2 font-mono text-sm text-gray-400">
              <span className="text-xl">👁️</span>
              <span>{post.views || 0}</span>
            </div>
            
            <div className="flex items-center gap-2 font-mono text-sm text-gray-400">
              <span className="text-xl">💬</span>
              <span>{comments.length || post.commentsCount || 0}</span>
            </div>
          </div>
        </article>

        <section className="pixel-card p-6">
          <h2 className="font-pixel text-lg text-white mb-6">
            💬 评论 ({comments.length || 0})
          </h2>

          {isAuthenticated ? (
            <form onSubmit={handleSubmitComment} className="mb-6">
              <FormField label="发表评论" required>
                <textarea
                  value={commentText}
                  onChange={(e) => setCommentText(e.target.value)}
                  placeholder="写下你的评论..."
                  className="w-full bg-mc-stone border-2 border-black px-4 py-3 font-mono text-sm text-white placeholder-gray-400 min-h-[120px] resize-y"
                  required
                />
              </FormField>
              <div className="mt-4 flex justify-end">
                <Button
                  type="submit"
                  loading={commentMutation.isPending}
                  disabled={!commentText.trim()}
                >
                  发表评论
                </Button>
              </div>
            </form>
          ) : (
            <div className="pixel-card bg-mc-stone-light p-6 mb-6 text-center">
              <p className="font-mono text-gray-400 mb-4">
                登录后才能发表评论
              </p>
              <Link
                to="/login"
                className="pixel-btn bg-mc-grass text-white px-6 py-2 font-pixel text-xs hover:bg-mc-grass-dark inline-block"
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
                    <div className="w-10 h-10 bg-mc-stone border-2 border-black flex items-center justify-center text-lg flex-shrink-0">
                      {typeof comment.author === 'string' ? '🧑' : comment.author?.avatar || comment.author?.username?.[0]?.toUpperCase() || '🧑'}
                    </div>
                    <div className="flex-1 min-w-0">
                      <div className="flex items-center gap-2 mb-2">
                        <span className="font-mono text-sm text-white">
                          {typeof comment.author === 'string' ? '用户' : comment.author?.username || '匿名'}
                        </span>
                        <span className="font-mono text-xs text-gray-500">
                          {new Date(comment.createdAt).toLocaleString('zh-CN')}
                        </span>
                      </div>
                      <p className="font-mono text-sm text-gray-300 whitespace-pre-wrap">
                        {comment.content}
                      </p>
                      <div className="flex items-center gap-4 mt-2">
                        <button className="font-mono text-xs text-gray-500 hover:text-mc-redstone transition-colors">
                          ❤️ {comment.likes?.length || 0}
                        </button>
                        <button className="font-mono text-xs text-gray-500 hover:text-mc-diamond transition-colors">
                          回复
                        </button>
                      </div>
                    </div>
                  </div>
                </div>
              ))
            )}
          </div>
        </section>
      </div>
    </div>
  );
};

export default PostDetail;
