import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { useAuthStore } from '../../stores/useAuthStore';
import { useUIStore } from '../../stores/useUIStore';

interface Comment {
  id: string;
  _id?: string;
  content: string;
  author: any;
  post: string;
  parentComment?: string;
  replies?: Comment[];
  likes: string[];
  isDeleted: boolean;
  createdAt: string;
  updatedAt: string;
}

interface CommentItemProps {
  comment: Comment;
  depth?: number;
  onReply?: (parentCommentId: string) => void;
  onLike?: (commentId: string) => void;
  onDelete?: (commentId: string) => void;
  isLiking?: boolean;
}

const CommentItem: React.FC<CommentItemProps> = ({
  comment,
  depth = 0,
  onReply,
  onLike,
  onDelete,
  isLiking = false,
}) => {
  const { isAuthenticated, user } = useAuthStore();
  const { showToast } = useUIStore();
  const [showReplyInput, setShowReplyInput] = useState(false);
  const [replyText, setReplyText] = useState('');
  const [isLiked, setIsLiked] = useState(false);
  const [likeAnimation, setLikeAnimation] = useState(false);

  const maxDepth = 3;
  const isAuthor = user && 
    (typeof comment.author === 'string' 
      ? comment.author === user.id 
      : comment.author?.id === user.id || comment.author?._id === user.id);
  const isAdmin = user?.role === 'admin';
  const canDelete = isAuthor || isAdmin;

  const handleLike = () => {
    if (!isAuthenticated) {
      showToast('请先登录', 'warning');
      return;
    }

    setLikeAnimation(true);
    setTimeout(() => setLikeAnimation(false), 500);
    
    setIsLiked(!isLiked);
    onLike?.(comment.id || comment._id!);
  };

  const handleReply = () => {
    if (!replyText.trim()) {
      onReply?.(comment.id || comment._id!);
      setReplyText('');
      setShowReplyInput(false);
    }
  };

  const handleDelete = () => {
    if (window.confirm('确定要删除这条评论吗？')) {
      onDelete?.(comment.id || comment._id!);
    }
  };

  if (comment.isDeleted) {
    return (
      <div className="pixel-card p-4 opacity-60">
        <p className="font-mono text-sm text-gray-500 italic">
          此评论已被删除
        </p>
      </div>
    );
  }

  const marginLeft = depth > 0 ? 'ml-8 md:ml-12' : '';
  const borderLeft = depth > 0 ? '2px solid #3D3D3D' : 'none';
  const paddingLeft = depth > 0 ? '16px' : '0';

  return (
    <div 
      className={marginLeft}
      style={{ 
        borderLeft: borderLeft,
        paddingLeft: paddingLeft,
        marginBottom: '16px'
      }}
    >
      <div className="pixel-card p-4 hover:bg-mc-stone-light transition-colors">
        <div className="flex items-start gap-3">
          {/* 头像 */}
          <div className="w-10 h-10 bg-mc-stone border-2 border-black flex items-center justify-center text-lg flex-shrink-0">
            {typeof comment.author === 'string' ? '🧑' : (
              comment.author?.avatar || 
              comment.author?.username?.[0]?.toUpperCase() || '🧑'
            )}
          </div>

          {/* 内容区域 */}
          <div className="flex-1 min-w-0">
            {/* 头部信息 */}
            <div className="flex items-center gap-2 mb-2">
              <Link
                to={`/profile/${
                  typeof comment.author === 'string' ? 'user' : comment.author?.username
                }`}
                className="font-mono text-sm text-white hover:text-mc-grass transition-colors"
              >
                {typeof comment.author === 'string' ? '用户' : comment.author?.username || '匿名'}
              </Link>
              <span className="font-mono text-xs text-gray-500">
                {new Date(comment.createdAt).toLocaleString('zh-CN')}
              </span>
            </div>

            {/* 评论内容 */}
            <p className="font-mono text-sm text-gray-300 whitespace-pre-wrap break-words">
              {comment.content}
            </p>

            {/* 操作按钮 */}
            <div className="flex items-center gap-4 mt-3">
              {/* 点赞按钮 */}
              <button
                onClick={handleLike}
                disabled={isLiking}
                className={`flex items-center gap-1 font-mono text-xs transition-all ${
                  isAuthenticated
                    ? 'text-gray-400 hover:text-mc-redstone cursor-pointer'
                    : 'text-gray-600 cursor-not-allowed'
                } ${isLiked ? 'text-mc-redstone' : ''}`}
              >
                <span className={`text-lg transition-transform ${likeAnimation ? 'scale-150' : ''}`}>
                  {isLiked ? '❤️' : '🤍'}
                </span>
                <span>{(comment.likes?.length || 0) + (isLiked ? 1 : 0)}</span>
              </button>

              {/* 回复按钮 */}
              {depth < maxDepth && (
                <button
                  onClick={() => setShowReplyInput(!showReplyInput)}
                  className="font-mono text-xs text-gray-400 hover:text-mc-diamond transition-colors cursor-pointer"
                >
                  回复
                </button>
              )}

              {/* 删除按钮 */}
              {canDelete && (
                <button
                  onClick={handleDelete}
                  className="font-mono text-xs text-gray-400 hover:text-red-400 transition-colors cursor-pointer"
                >
                  删除
                </button>
              )}
            </div>

            {/* 回复输入框 */}
            {showReplyInput && isAuthenticated && (
              <div className="mt-4">
                <textarea
                  value={replyText}
                  onChange={(e) => setReplyText(e.target.value)}
                  placeholder="写下你的回复..."
                  className="w-full bg-mc-stone border-2 border-black px-3 py-2 font-mono text-sm text-white placeholder-gray-400 min-h-[80px] resize-none"
                  autoFocus
                />
                <div className="flex gap-2 mt-2">
                  <button
                    onClick={handleReply}
                    disabled={!replyText.trim()}
                    className="pixel-btn bg-mc-diamond text-mc-stone px-4 py-1 font-pixel text-xs hover:bg-cyan-400 disabled:opacity-50"
                  >
                    回复
                  </button>
                  <button
                    onClick={() => {
                      setShowReplyInput(false);
                      setReplyText('');
                    }}
                    className="pixel-btn bg-mc-stone-light text-white px-4 py-1 font-pixel text-xs hover:bg-mc-stone"
                  >
                    取消
                  </button>
                </div>
              </div>
            )}
          </div>
        </div>
      </div>

      {/* 嵌套回复 */}
      {comment.replies && comment.replies.length > 0 && (
        <div className="mt-4">
          {comment.replies.map((reply) => (
            <CommentItem
              key={reply.id || reply._id}
              comment={reply}
              depth={depth + 1}
              onReply={onReply}
              onLike={onLike}
              onDelete={onDelete}
              isLiking={isLiking}
            />
          ))}
        </div>
      )}
    </div>
  );
};

export default CommentItem;
