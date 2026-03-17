import React from 'react';
import { Link } from 'react-router-dom';

const Home: React.FC = () => {
  const featuredPosts = [
    {
      id: 1,
      title: '【教程】1.20 生存模式完美开局指南',
      author: '方块大师',
      avatar: '🧙',
      replies: 256,
      views: '12.5K',
      time: '2小时前',
      tag: '精华',
      tagColor: 'bg-mc-diamond',
    },
    {
      id: 2,
      title: '【建筑展示】中世纪城堡 - 耗时300小时',
      author: '建筑师小王',
      avatar: '🏰',
      replies: 189,
      views: '8.2K',
      time: '5小时前',
      tag: '推荐',
      tagColor: 'bg-mc-gold',
    },
    {
      id: 3,
      title: '【资源】原版高清材质包 v3.0 发布',
      author: '材质达人',
      avatar: '🎨',
      replies: 432,
      views: '25.1K',
      time: '1天前',
      tag: '热门',
      tagColor: 'bg-mc-redstone',
    },
  ];

  const popularSkins = [
    { id: 1, name: '钻石战士', author: 'SkinMaster', likes: 1234, emoji: '⚔️' },
    { id: 2, name: '魔法法师', author: 'WizardCraft', likes: 987, emoji: '🧙' },
    { id: 3, name: '龙骑士', author: 'DragonLord', likes: 856, emoji: '🐉' },
    { id: 4, name: '忍者', author: 'ShadowArt', likes: 743, emoji: '🥷' },
  ];

  const communityStats = [
    { label: '会员', value: '125,678', icon: '👥', color: 'text-mc-grass' },
    { label: '帖子', value: '892,345', icon: '💬', color: 'text-mc-diamond' },
    { label: '皮肤', value: '45,678', icon: '🎭', color: 'text-mc-gold' },
    { label: '在线', value: '2,345', icon: '🟢', color: 'text-mc-redstone' },
  ];

  return (
    <div className="min-h-screen">
      {/* Hero Section */}
      <section className="relative py-20 overflow-hidden">
        {/* Background Blocks */}
        <div className="absolute inset-0 opacity-10">
          {[...Array(20)].map((_, i) => (
            <div
              key={i}
              className="absolute w-16 h-16 border-2 border-mc-grass"
              style={{
                left: `${Math.random() * 100}%`,
                top: `${Math.random() * 100}%`,
                animationDelay: `${Math.random() * 2}s`,
                animation: `float ${3 + Math.random() * 2}s ease-in-out infinite`,
              }}
            />
          ))}
        </div>

        <div className="max-w-7xl mx-auto px-4 relative z-10">
          <div className="text-center mb-12">
            <div className="inline-block mb-6 animate-float">
              <div className="text-8xl">⛏️</div>
            </div>
            <h1 className="font-pixel text-2xl md:text-4xl text-mc-grass pixel-text mb-4">
              欢迎来到 BLOCKCRAFT
            </h1>
            <p className="font-mono text-lg md:text-xl text-gray-300 mb-8 max-w-2xl mx-auto">
              最大的中文我的世界玩家社区<br />
              分享创造，探索无限可能
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Link
                to="/forum"
                className="pixel-btn bg-mc-grass text-white px-8 py-4 font-pixel text-sm hover:bg-mc-grass-dark"
              >
                开始探索 🚀
              </Link>
              <button className="pixel-btn bg-mc-stone-light text-white px-8 py-4 font-pixel text-sm hover:bg-mc-stone">
                了解更多
              </button>
            </div>
          </div>

          {/* Stats */}
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mt-16">
            {communityStats.map((stat, index) => (
              <div
                key={index}
                className="pixel-card p-6 text-center"
                style={{ animationDelay: `${index * 0.1}s` }}
              >
                <div className={`text-4xl mb-2 ${stat.color}`}>{stat.icon}</div>
                <div className="font-pixel text-lg text-white mb-1">{stat.value}</div>
                <div className="font-mono text-xs text-gray-400">{stat.label}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Featured Section */}
      <section className="py-16">
        <div className="max-w-7xl mx-auto px-4">
          <div className="flex items-center justify-between mb-8">
            <div>
              <h2 className="font-pixel text-xl text-mc-diamond pixel-text flex items-center">
                <span className="mr-3">🔥</span>
                热门帖子
              </h2>
              <p className="font-mono text-sm text-gray-400 mt-2">社区最受欢迎的内容</p>
            </div>
            <Link
              to="/forum"
              className="font-mono text-sm text-mc-grass hover:text-mc-grass-dark transition-colors"
            >
              查看全部 →
            </Link>
          </div>

          <div className="grid gap-6">
            {featuredPosts.map((post, index) => (
              <Link
                key={post.id}
                to={`/forum/${post.id}`}
                className="pixel-card p-6 hover:bg-mc-stone-light transition-colors group"
              >
                <div className="flex flex-col md:flex-row md:items-center gap-4">
                  <div className="w-12 h-12 bg-mc-stone border-2 border-black flex items-center justify-center text-2xl flex-shrink-0">
                    {post.avatar}
                  </div>
                  <div className="flex-1 min-w-0">
                    <div className="flex items-center gap-3 mb-2">
                      <span className={`${post.tagColor} px-3 py-1 font-pixel text-xs text-mc-stone border-2 border-black`}>
                        {post.tag}
                      </span>
                      <h3 className="font-mono text-lg text-white group-hover:text-mc-grass transition-colors truncate">
                        {post.title}
                      </h3>
                    </div>
                    <div className="flex items-center gap-4 font-mono text-sm text-gray-400">
                      <span>作者: {post.author}</span>
                      <span>💬 {post.replies}</span>
                      <span>👁️ {post.views}</span>
                      <span>{post.time}</span>
                    </div>
                  </div>
                  <div className="text-mc-grass text-2xl group-hover:translate-x-2 transition-transform">
                    →
                  </div>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* Popular Skins Section */}
      <section className="py-16 bg-mc-stone/30">
        <div className="max-w-7xl mx-auto px-4">
          <div className="flex items-center justify-between mb-8">
            <div>
              <h2 className="font-pixel text-xl text-mc-gold pixel-text flex items-center">
                <span className="mr-3">🎭</span>
                热门皮肤
              </h2>
              <p className="font-mono text-sm text-gray-400 mt-2">本周最受欢迎的皮肤</p>
            </div>
            <Link
              to="/skins"
              className="font-mono text-sm text-mc-gold hover:text-mc-gold-dark transition-colors"
            >
              皮肤库 →
            </Link>
          </div>

          <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
            {popularSkins.map((skin, index) => (
              <Link
                key={skin.id}
                to={`/skins/${skin.id}`}
                className="pixel-card p-6 text-center group"
              >
                <div className="w-24 h-24 mx-auto bg-mc-stone border-4 border-black mb-4 flex items-center justify-center text-5xl group-hover:scale-110 transition-transform">
                  {skin.emoji}
                </div>
                <h3 className="font-mono text-sm text-white mb-1 truncate">{skin.name}</h3>
                <p className="font-mono text-xs text-gray-400 mb-3">by {skin.author}</p>
                <div className="flex items-center justify-center gap-1 font-mono text-xs text-mc-redstone">
                  <span>❤️</span>
                  <span>{skin.likes}</span>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20">
        <div className="max-w-4xl mx-auto px-4">
          <div className="pixel-card bg-gradient-to-br from-mc-grass to-mc-grass-dark p-12 text-center">
            <h2 className="font-pixel text-2xl text-white pixel-text mb-4">
              准备好开始冒险了吗？
            </h2>
            <p className="font-mono text-lg text-gray-200 mb-8">
              加入我们的社区，与百万玩家一起创造精彩！
            </p>
            <button className="pixel-btn bg-mc-stone text-white px-10 py-4 font-pixel text-sm hover:bg-mc-stone-light">
              立即注册 ✨
            </button>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Home;
