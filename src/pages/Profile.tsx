import React, { useState } from 'react';
import { useParams, Link, useNavigate } from 'react-router-dom';
import { useAuthStore } from '../stores/useAuthStore';
import { useUIStore } from '../stores/useUIStore';
import { api } from '../services/api';

const Profile: React.FC = () => {
  const { username } = useParams<{ username: string }>();
  const navigate = useNavigate();
  const { isAuthenticated, user: currentUser } = useAuthStore();
  const { showToast } = useUIStore();

  const [activeTab, setActiveTab] = useState<'posts' | 'skins' | 'about'>('posts');
  const [isFollowing, setIsFollowing] = useState(false);
  const [isEditing, setIsEditing] = useState(false);

  // 模拟用户数据（实际项目中应该从API获取）
  const profileData = {
    id: '1',
    username: username || '方块大师',
    avatar: '🧙',
    bio: '热爱我的世界的建筑师，擅长中世纪风格建筑。分享建筑教程和创意设计！',
    role: 'user',
    minecraftUUID: 'abc123-def456-ghi789',
    joinDate: '2023-01-15',
    stats: {
      posts: 156,
      skins: 42,
      followers: 2345,
      following: 123,
      likes: 8923,
    },
    badges: [
      { name: '建筑大师', icon: '🏆', color: 'bg-mc-gold' },
      { name: '活跃用户', icon: '⭐', color: 'bg-mc-diamond' },
      { name: '资深玩家', icon: '🎮', color: 'bg-mc-grass' },
    ],
  };

  // 模拟用户的帖子
  const userPosts = [
    {
      id: 1,
      title: '【教程】1.20 生存模式完美开局指南',
      category: 'tutorial',
      likes: 256,
      comments: 89,
      views: '12.5K',
      createdAt: '2024-01-20',
    },
    {
      id: 2,
      title: '【建筑展示】中世纪城堡 - 耗时300小时',
      category: 'showcase',
      likes: 189,
      comments: 45,
      views: '8.2K',
      createdAt: '2024-01-18',
    },
  ];

  // 模拟用户的皮肤
  const userSkins = [
    {
      id: 1,
      name: '钻石战士',
      category: 'warrior',
      likes: 1234,
      downloads: 5678,
      createdAt: '2024-01-15',
      emoji: '⚔️',
    },
    {
      id: 2,
      name: '魔法法师',
      category: 'magic',
      likes: 987,
      downloads: 4321,
      createdAt: '2024-01-12',
      emoji: '🧙',
    },
  ];

  const isOwnProfile = currentUser?.username === username;

  const handleFollow = () => {
    if (!isAuthenticated) {
      navigate('/login');
      return;
    }
    setIsFollowing(!isFollowing);
    showToast(isFollowing ? '已取消关注' : '关注成功', 'success');
  };

  const handleEditProfile = () => {
    setIsEditing(!isEditing);
  };

  const categoryLabels: Record<string, string> = {
    discussion: '讨论',
    tutorial: '教程',
    showcase: '展示',
    resource: '资源',
    help: '求助',
  };

  const categoryColors: Record<string, string> = {
    discussion: 'bg-mc-diamond',
    tutorial: 'bg-mc-grass',
    showcase: 'bg-mc-gold',
    resource: 'bg-mc-redstone',
    help: 'bg-orange-500',
  };

  return (
    <div className="min-h-screen py-8">
      <div className="max-w-6xl mx-auto px-4">
        {/* 个人资料头部 */}
        <div className="pixel-card p-8 mb-8">
          <div className="flex flex-col md:flex-row gap-8">
            {/* 头像 */}
            <div className="flex-shrink-0">
              <div className="w-32 h-32 bg-mc-stone border-4 border-black flex items-center justify-center text-6xl">
                {profileData.avatar}
              </div>
            </div>

            {/* 用户信息 */}
            <div className="flex-1">
              <div className="flex flex-col md:flex-row md:items-start md:justify-between gap-4 mb-4">
                <div>
                  <h1 className="font-pixel text-2xl text-white pixel-text mb-2">
                    {profileData.username}
                  </h1>
                  <div className="flex flex-wrap items-center gap-2 mb-3">
                    {profileData.badges.map((badge, index) => (
                      <span
                        key={index}
                        className={`${badge.color} px-3 py-1 font-pixel text-xs text-mc-stone border-2 border-black`}
                      >
                        {badge.icon} {badge.name}
                      </span>
                    ))}
                  </div>
                  <p className="font-mono text-sm text-gray-400 mb-2">
                    加入于 {profileData.joinDate}
                  </p>
                </div>

                {/* 操作按钮 */}
                <div className="flex gap-3">
                  {isOwnProfile ? (
                    <>
                      <button
                        onClick={handleEditProfile}
                        className="pixel-btn bg-mc-diamond text-mc-stone px-6 py-2 font-pixel text-xs hover:bg-cyan-400"
                      >
                        编辑资料
                      </button>
                      <Link
                        to="/settings"
                        className="pixel-btn bg-mc-stone-light text-white px-6 py-2 font-pixel text-xs hover:bg-mc-stone"
                      >
                        设置
                      </Link>
                    </>
                  ) : (
                    <>
                      <button
                        onClick={handleFollow}
                        className={`pixel-btn px-6 py-2 font-pixel text-xs ${
                          isFollowing
                            ? 'bg-mc-stone-light text-white hover:bg-mc-stone'
                            : 'bg-mc-grass text-white hover:bg-mc-grass-dark'
                        }`}
                      >
                        {isFollowing ? '已关注' : '关注'}
                      </button>
                      <button className="pixel-btn bg-mc-stone-light text-white px-6 py-2 font-pixel text-xs hover:bg-mc-stone">
                        私信
                      </button>
                    </>
                  )}
                </div>
              </div>

              {/* 个人简介 */}
              <p className="font-mono text-sm text-gray-300 mb-4">
                {profileData.bio}
              </p>

              {/* 统计数据 */}
              <div className="grid grid-cols-3 md:grid-cols-6 gap-4">
                <div className="text-center">
                  <div className="font-pixel text-lg text-white">
                    {profileData.stats.posts}
                  </div>
                  <div className="font-mono text-xs text-gray-500">帖子</div>
                </div>
                <div className="text-center">
                  <div className="font-pixel text-lg text-white">
                    {profileData.stats.skins}
                  </div>
                  <div className="font-mono text-xs text-gray-500">皮肤</div>
                </div>
                <div className="text-center">
                  <div className="font-pixel text-lg text-white">
                    {profileData.stats.followers.toLocaleString()}
                  </div>
                  <div className="font-mono text-xs text-gray-500">粉丝</div>
                </div>
                <div className="text-center">
                  <div className="font-pixel text-lg text-white">
                    {profileData.stats.following}
                  </div>
                  <div className="font-mono text-xs text-gray-500">关注</div>
                </div>
                <div className="text-center">
                  <div className="font-pixel text-lg text-white">
                    {profileData.stats.likes.toLocaleString()}
                  </div>
                  <div className="font-mono text-xs text-gray-500">获赞</div>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* 标签切换 */}
        <div className="pixel-card p-4 mb-6">
          <div className="flex gap-4">
            <button
              onClick={() => setActiveTab('posts')}
              className={`font-pixel text-sm px-4 py-2 border-2 border-black transition-colors ${
                activeTab === 'posts'
                  ? 'bg-mc-diamond text-mc-stone'
                  : 'bg-mc-stone text-white hover:bg-mc-stone-light'
              }`}
            >
              📝 帖子
            </button>
            <button
              onClick={() => setActiveTab('skins')}
              className={`font-pixel text-sm px-4 py-2 border-2 border-black transition-colors ${
                activeTab === 'skins'
                  ? 'bg-mc-gold text-mc-stone'
                  : 'bg-mc-stone text-white hover:bg-mc-stone-light'
              }`}
            >
              🎭 皮肤
            </button>
            <button
              onClick={() => setActiveTab('about')}
              className={`font-pixel text-sm px-4 py-2 border-2 border-black transition-colors ${
                activeTab === 'about'
                  ? 'bg-mc-grass text-white'
                  : 'bg-mc-stone text-white hover:bg-mc-stone-light'
              }`}
            >
              ℹ️ 关于
            </button>
          </div>
        </div>

        {/* 内容区域 */}
        {activeTab === 'posts' && (
          <div className="space-y-4">
            {userPosts.map((post) => (
              <Link
                key={post.id}
                to={`/forum/${post.id}`}
                className="pixel-card p-6 hover:bg-mc-stone-light transition-colors group"
              >
                <div className="flex flex-col md:flex-row md:items-center gap-4">
                  <div className="flex-1 min-w-0">
                    <div className="flex items-center gap-3 mb-2">
                      <span
                        className={`${categoryColors[post.category]} px-3 py-1 font-pixel text-xs text-mc-stone border-2 border-black`}
                      >
                        {categoryLabels[post.category]}
                      </span>
                      <h3 className="font-mono text-lg text-white group-hover:text-mc-grass transition-colors truncate">
                        {post.title}
                      </h3>
                    </div>
                    <div className="flex items-center gap-4 font-mono text-sm text-gray-400">
                      <span>❤️ {post.likes}</span>
                      <span>💬 {post.comments}</span>
                      <span>👁️ {post.views}</span>
                      <span>{post.createdAt}</span>
                    </div>
                  </div>
                  <div className="text-mc-grass text-2xl group-hover:translate-x-2 transition-transform">
                    →
                  </div>
                </div>
              </Link>
            ))}
          </div>
        )}

        {activeTab === 'skins' && (
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
            {userSkins.map((skin) => (
              <Link
                key={skin.id}
                to={`/skins/${skin.id}`}
                className="pixel-card p-6 text-center group"
              >
                <div className="w-24 h-24 mx-auto bg-mc-stone border-4 border-black mb-4 flex items-center justify-center text-5xl group-hover:scale-110 transition-transform">
                  {skin.emoji}
                </div>
                <h3 className="font-mono text-sm text-white mb-1 truncate">
                  {skin.name}
                </h3>
                <div className="flex items-center justify-center gap-3 font-mono text-xs text-gray-400 mb-3">
                  <span>❤️ {skin.likes}</span>
                  <span>⬇️ {skin.downloads}</span>
                </div>
                <div className="font-mono text-xs text-gray-500">
                  {skin.createdAt}
                </div>
              </Link>
            ))}
          </div>
        )}

        {activeTab === 'about' && (
          <div className="pixel-card p-8">
            <h2 className="font-pixel text-xl text-white mb-6">关于 {profileData.username}</h2>
            
            <div className="space-y-6">
              <div>
                <h3 className="font-pixel text-sm text-mc-diamond mb-2">个人简介</h3>
                <p className="font-mono text-sm text-gray-300">{profileData.bio}</p>
              </div>

              <div>
                <h3 className="font-pixel text-sm text-mc-diamond mb-2">Minecraft 信息</h3>
                <div className="font-mono text-sm text-gray-300">
                  <p>游戏 UUID: {profileData.minecraftUUID}</p>
                </div>
              </div>

              <div>
                <h3 className="font-pixel text-sm text-mc-diamond mb-2">社区成就</h3>
                <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                  {profileData.badges.map((badge, index) => (
                    <div key={index} className="pixel-card-sm p-4 text-center">
                      <div className="text-3xl mb-2">{badge.icon}</div>
                      <div className={`${badge.color} px-2 py-1 font-pixel text-xs text-mc-stone border-2 border-black`}>
                        {badge.name}
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              <div>
                <h3 className="font-pixel text-sm text-mc-diamond mb-2">统计数据</h3>
                <div className="grid grid-cols-2 md:grid-cols-5 gap-4">
                  <div className="pixel-card-sm p-4 text-center">
                    <div className="font-pixel text-2xl text-white mb-1">{profileData.stats.posts}</div>
                    <div className="font-mono text-xs text-gray-500">帖子</div>
                  </div>
                  <div className="pixel-card-sm p-4 text-center">
                    <div className="font-pixel text-2xl text-white mb-1">{profileData.stats.skins}</div>
                    <div className="font-mono text-xs text-gray-500">皮肤</div>
                  </div>
                  <div className="pixel-card-sm p-4 text-center">
                    <div className="font-pixel text-2xl text-white mb-1">{profileData.stats.followers.toLocaleString()}</div>
                    <div className="font-mono text-xs text-gray-500">粉丝</div>
                  </div>
                  <div className="pixel-card-sm p-4 text-center">
                    <div className="font-pixel text-2xl text-white mb-1">{profileData.stats.likes.toLocaleString()}</div>
                    <div className="font-mono text-xs text-gray-500">获赞</div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default Profile;
