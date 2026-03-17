import React, { useState } from 'react';

interface ShareButtonProps {
  title: string;
  url?: string;
  text?: string;
  className?: string;
}

const ShareButton: React.FC<ShareButtonProps> = ({
  title,
  url,
  text,
  className = '',
}) => {
  const [showMenu, setShowMenu] = useState(false);
  const [copied, setCopied] = useState(false);

  const shareUrl = url || window.location.href;
  const shareText = text || title;

  const shareOptions = [
    {
      name: '复制链接',
      icon: '🔗',
      action: async () => {
        try {
          await navigator.clipboard.writeText(shareUrl);
          setCopied(true);
          setTimeout(() => setCopied(false), 2000);
        } catch (error) {
          console.error('复制失败:', error);
          alert('复制链接失败，请手动复制');
        }
      },
    },
    {
      name: '微信',
      icon: '💬',
      action: () => {
        alert('请截图分享到微信');
      },
    },
    {
      name: '微博',
      icon: '📢',
      action: () => {
        const weiboUrl = `https://service.weibo.com/share/share.php?url=${encodeURIComponent(shareUrl)}&title=${encodeURIComponent(shareText)}`;
        window.open(weiboUrl, '_blank');
      },
    },
    {
      name: 'QQ',
      icon: '🐧',
      action: () => {
        const qqUrl = `https://connect.qq.com/widget/shareqq/index.html?url=${encodeURIComponent(shareUrl)}&title=${encodeURIComponent(shareText)}`;
        window.open(qqUrl, '_blank');
      },
    },
    {
      name: '原生分享',
      icon: '📤',
      action: async () => {
        if (navigator.share) {
          try {
            await navigator.share({
              title,
              text: shareText,
              url: shareUrl,
            });
          } catch (error) {
            console.log('分享取消或失败:', error);
          }
        } else {
          alert('您的浏览器不支持原生分享，请使用其他方式分享');
        }
      },
    },
  ];

  const handleShare = async (option: typeof shareOptions[0]) => {
    await option.action();
    setShowMenu(false);
  };

  return (
    <div className={`relative ${className}`}>
      <button
        onClick={() => setShowMenu(!showMenu)}
        className="pixel-btn bg-mc-stone-light text-white px-4 py-2 font-pixel text-xs hover:bg-mc-stone flex items-center gap-2"
      >
        <span>{copied ? '✅' : '📤'}</span>
        <span>{copied ? '已复制' : '分享'}</span>
      </button>

      {showMenu && (
        <div className="absolute right-0 top-full mt-2 pixel-card bg-mc-stone p-2 z-50 min-w-48">
          <div className="space-y-1">
            {shareOptions.map((option, index) => (
              <button
                key={index}
                onClick={() => handleShare(option)}
                className="w-full text-left px-4 py-2 font-mono text-sm text-white hover:bg-mc-stone-light flex items-center gap-3 transition-colors"
              >
                <span className="text-lg">{option.icon}</span>
                <span>{option.name}</span>
              </button>
            ))}
          </div>
        </div>
      )}
    </div>
  );
};

export default ShareButton;
