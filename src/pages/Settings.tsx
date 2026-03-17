import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuthStore } from '../stores/useAuthStore';
import { useUIStore } from '../stores/useUIStore';

const Settings: React.FC = () => {
  const navigate = useNavigate();
  const { isAuthenticated, user, logout } = useAuthStore();
  const { theme, setTheme, showToast } = useUIStore();

  const [activeTab, setActiveTab] = useState<'account' | 'notifications' | 'privacy' | 'appearance'>('account');
  const [isSaving, setIsSaving] = useState(false);
  const [showDeleteConfirm, setShowDeleteConfirm] = useState(false);

  // 账户设置表单
  const [accountForm, setAccountForm] = useState({
    username: '',
    email: '',
    bio: '',
    minecraftUUID: '',
  });

  // 通知设置
  const [notificationSettings, setNotificationSettings] = useState({
    emailNotifications: true,
    pushNotifications: true,
    replyNotifications: true,
    likeNotifications: true,
    followNotifications: true,
    newsletter: false,
  });

  // 隐私设置
  const [privacySettings, setPrivacySettings] = useState({
    profileVisibility: 'public' as 'public' | 'followers' | 'private',
    showEmail: false,
    showOnlineStatus: true,
    allowFollowRequests: true,
    allowMessages: 'everyone' as 'everyone' | 'followers' | 'no_one',
  });

  useEffect(() => {
    if (user) {
      setAccountForm({
        username: user.username || '',
        email: user.email || '',
        bio: user.bio || '',
        minecraftUUID: user.minecraftUUID || '',
      });
    }
  }, [user]);

  if (!isAuthenticated) {
    return (
      <div className="min-h-screen py-8">
        <div className="max-w-4xl mx-auto px-4">
          <div className="pixel-card p-8 text-center">
            <div className="text-6xl mb-4">🔒</div>
            <h2 className="font-pixel text-xl text-white mb-4">需要登录</h2>
            <p className="font-mono text-gray-400 mb-6">请先登录后再访问设置</p>
            <button
              onClick={() => navigate('/login')}
              className="pixel-btn bg-mc-grass text-white px-8 py-3 font-pixel text-sm hover:bg-mc-grass-dark"
            >
              去登录
            </button>
          </div>
        </div>
      </div>
    );
  }

  const handleAccountChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    setAccountForm(prev => ({ ...prev, [name]: value }));
  };

  const handleSaveAccount = async () => {
    setIsSaving(true);
    try {
      // 这里应该调用 API 更新用户资料
      // await api.updateProfile(accountForm);
      showToast('账户设置已保存', 'success');
    } catch (error) {
      showToast('保存失败，请重试', 'error');
    } finally {
      setIsSaving(false);
    }
  };

  const handleLogout = () => {
    logout();
    showToast('已退出登录', 'success');
    navigate('/');
  };

  const handleDeleteAccount = () => {
    if (showDeleteConfirm) {
      // 这里应该调用 API 删除账户
      showToast('账户已删除', 'success');
      logout();
      navigate('/');
    } else {
      setShowDeleteConfirm(true);
    }
  };

  const tabs = [
    { id: 'account', label: '账户设置', icon: '👤' },
    { id: 'notifications', label: '通知偏好', icon: '🔔' },
    { id: 'privacy', label: '隐私设置', icon: '🔒' },
    { id: 'appearance', label: '外观设置', icon: '🎨' },
  ];

  return (
    <div className="min-h-screen py-8">
      <div className="max-w-6xl mx-auto px-4">
        {/* 页面标题 */}
        <div className="mb-8">
          <h1 className="font-pixel text-2xl text-mc-diamond pixel-text mb-4">
            ⚙️ 用户设置
          </h1>
          <p className="font-mono text-gray-400">
            管理你的账户和偏好设置
          </p>
        </div>

        <div className="flex flex-col lg:flex-row gap-8">
          {/* 侧边栏 */}
          <div className="lg:w-64 flex-shrink-0">
            <div className="pixel-card p-4">
              <div className="space-y-2">
                {tabs.map((tab) => (
                  <button
                    key={tab.id}
                    onClick={() => setActiveTab(tab.id as any)}
                    className={`w-full text-left px-4 py-3 font-mono text-sm border-2 border-black transition-all ${
                      activeTab === tab.id
                        ? 'bg-mc-diamond text-mc-stone'
                        : 'bg-mc-stone-light text-gray-300 hover:bg-mc-stone'
                    }`}
                  >
                    <span className="mr-2">{tab.icon}</span>
                    {tab.label}
                  </button>
                ))}
              </div>
            </div>
          </div>

          {/* 设置内容 */}
          <div className="flex-1">
            {/* 账户设置 */}
            {activeTab === 'account' && (
              <div className="space-y-6">
                <div className="pixel-card p-6">
                  <h2 className="font-pixel text-lg text-white mb-6">账户信息</h2>
                  
                  <div className="space-y-4">
                    <div>
                      <label className="block font-pixel text-sm text-white mb-2">用户名</label>
                      <input
                        type="text"
                        name="username"
                        value={accountForm.username}
                        onChange={handleAccountChange}
                        className="w-full bg-mc-stone border-2 border-black px-4 py-3 font-mono text-white focus:border-mc-diamond focus:outline-none"
                      />
                    </div>

                    <div>
                      <label className="block font-pixel text-sm text-white mb-2">邮箱地址</label>
                      <input
                        type="email"
                        name="email"
                        value={accountForm.email}
                        onChange={handleAccountChange}
                        className="w-full bg-mc-stone border-2 border-black px-4 py-3 font-mono text-white focus:border-mc-diamond focus:outline-none"
                      />
                    </div>

                    <div>
                      <label className="block font-pixel text-sm text-white mb-2">个人简介</label>
                      <textarea
                        name="bio"
                        value={accountForm.bio}
                        onChange={handleAccountChange}
                        placeholder="介绍一下你自己..."
                        className="w-full bg-mc-stone border-2 border-black px-4 py-3 font-mono text-white placeholder-gray-400 focus:border-mc-diamond focus:outline-none resize-none"
                        rows={4}
                        maxLength={200}
                      />
                      <div className="mt-1 font-mono text-xs text-gray-500">
                        {accountForm.bio.length}/200 字符
                      </div>
                    </div>

                    <div>
                      <label className="block font-pixel text-sm text-white mb-2">Minecraft UUID</label>
                      <input
                        type="text"
                        name="minecraftUUID"
                        value={accountForm.minecraftUUID}
                        onChange={handleAccountChange}
                        placeholder="输入你的游戏内UUID"
                        className="w-full bg-mc-stone border-2 border-black px-4 py-3 font-mono text-white placeholder-gray-400 focus:border-mc-diamond focus:outline-none"
                      />
                    </div>
                  </div>

                  <div className="mt-6">
                    <button
                      onClick={handleSaveAccount}
                      disabled={isSaving}
                      className="pixel-btn bg-mc-grass text-white px-8 py-3 font-pixel text-sm hover:bg-mc-grass-dark disabled:opacity-50"
                    >
                      {isSaving ? '保存中...' : '保存更改'}
                    </button>
                  </div>
                </div>

                <div className="pixel-card p-6">
                  <h2 className="font-pixel text-lg text-white mb-6">安全选项</h2>
                  
                  <div className="space-y-4">
                    <button className="w-full text-left pixel-card-sm bg-mc-stone p-4 hover:bg-mc-stone-light">
                      <div className="font-pixel text-sm text-white mb-1">修改密码</div>
                      <div className="font-mono text-xs text-gray-400">更新你的账户密码</div>
                    </button>

                    <button className="w-full text-left pixel-card-sm bg-mc-stone p-4 hover:bg-mc-stone-light">
                      <div className="font-pixel text-sm text-white mb-1">两步验证</div>
                      <div className="font-mono text-xs text-gray-400">增强账户安全性</div>
                    </button>
                  </div>
                </div>

                <div className="pixel-card p-6 border-red-500">
                  <h2 className="font-pixel text-lg text-red-400 mb-4">危险区域</h2>
                  
                  <div className="space-y-4">
                    <button
                      onClick={handleLogout}
                      className="w-full pixel-btn bg-mc-stone-light text-white px-6 py-3 font-pixel text-sm hover:bg-mc-stone"
                    >
                      退出登录
                    </button>
                    
                    <button
                      onClick={handleDeleteAccount}
                      className="w-full pixel-btn bg-red-500 text-white px-6 py-3 font-pixel text-sm hover:bg-red-600"
                    >
                      {showDeleteConfirm ? '确认删除账户' : '删除账户'}
                    </button>
                    
                    {showDeleteConfirm && (
                      <p className="font-mono text-xs text-red-400">
                        警告：此操作不可逆！所有数据将被永久删除。
                      </p>
                    )}
                  </div>
                </div>
              </div>
            )}

            {/* 通知设置 */}
            {activeTab === 'notifications' && (
              <div className="pixel-card p-6">
                <h2 className="font-pixel text-lg text-white mb-6">通知偏好</h2>
                
                <div className="space-y-6">
                  {[
                    { key: 'emailNotifications', label: '邮件通知', desc: '通过邮件接收重要更新' },
                    { key: 'pushNotifications', label: '推送通知', desc: '接收浏览器推送通知' },
                    { key: 'replyNotifications', label: '回复通知', desc: '有人回复你的帖子时通知' },
                    { key: 'likeNotifications', label: '点赞通知', desc: '有人点赞你的内容时通知' },
                    { key: 'followNotifications', label: '关注通知', desc: '有新粉丝时通知' },
                    { key: 'newsletter', label: '新闻订阅', desc: '接收社区活动和更新' },
                  ].map((item) => (
                    <label key={item.key} className="flex items-start gap-4 cursor-pointer">
                      <input
                        type="checkbox"
                        checked={notificationSettings[item.key as keyof typeof notificationSettings]}
                        onChange={(e) => setNotificationSettings(prev => ({
                          ...prev,
                          [item.key]: e.target.checked,
                        }))}
                        className="w-6 h-6 mt-1"
                      />
                      <div>
                        <div className="font-pixel text-sm text-white">{item.label}</div>
                        <div className="font-mono text-xs text-gray-400">{item.desc}</div>
                      </div>
                    </label>
                  ))}
                </div>

                <div className="mt-8">
                  <button
                    onClick={() => showToast('通知设置已保存', 'success')}
                    className="pixel-btn bg-mc-grass text-white px-8 py-3 font-pixel text-sm hover:bg-mc-grass-dark"
                  >
                    保存设置
                  </button>
                </div>
              </div>
            )}

            {/* 隐私设置 */}
            {activeTab === 'privacy' && (
              <div className="pixel-card p-6">
                <h2 className="font-pixel text-lg text-white mb-6">隐私设置</h2>
                
                <div className="space-y-6">
                  <div>
                    <label className="block font-pixel text-sm text-white mb-2">资料可见性</label>
                    <select
                      value={privacySettings.profileVisibility}
                      onChange={(e) => setPrivacySettings(prev => ({
                        ...prev,
                        profileVisibility: e.target.value as any,
                      }))}
                      className="w-full bg-mc-stone border-2 border-black px-4 py-3 font-mono text-white focus:border-mc-diamond focus:outline-none"
                    >
                      <option value="public">公开 - 所有人可见</option>
                      <option value="followers">仅粉丝可见</option>
                      <option value="private">私密 - 仅自己可见</option>
                    </select>
                  </div>

                  <div>
                    <label className="block font-pixel text-sm text-white mb-2">私信权限</label>
                    <select
                      value={privacySettings.allowMessages}
                      onChange={(e) => setPrivacySettings(prev => ({
                        ...prev,
                        allowMessages: e.target.value as any,
                      }))}
                      className="w-full bg-mc-stone border-2 border-black px-4 py-3 font-mono text-white focus:border-mc-diamond focus:outline-none"
                    >
                      <option value="everyone">所有人</option>
                      <option value="followers">仅粉丝</option>
                      <option value="no_one">没有人</option>
                    </select>
                  </div>

                  <div className="space-y-4">
                    {[
                      { key: 'showEmail' as const, label: '显示邮箱地址', desc: '允许其他人看到你的邮箱' },
                      { key: 'showOnlineStatus' as const, label: '显示在线状态', desc: '让其他人知道你是否在线' },
                      { key: 'allowFollowRequests' as const, label: '允许关注请求', desc: '任何人都可以关注你' },
                    ].map((item) => (
                      <label key={item.key} className="flex items-start gap-4 cursor-pointer">
                        <input
                          type="checkbox"
                          checked={privacySettings[item.key]}
                          onChange={(e) => setPrivacySettings(prev => ({
                            ...prev,
                            [item.key]: e.target.checked,
                          }))}
                          className="w-6 h-6 mt-1"
                        />
                        <div>
                          <div className="font-pixel text-sm text-white">{item.label}</div>
                          <div className="font-mono text-xs text-gray-400">{item.desc}</div>
                        </div>
                      </label>
                    ))}
                  </div>
                </div>

                <div className="mt-8">
                  <button
                    onClick={() => showToast('隐私设置已保存', 'success')}
                    className="pixel-btn bg-mc-grass text-white px-8 py-3 font-pixel text-sm hover:bg-mc-grass-dark"
                  >
                    保存设置
                  </button>
                </div>
              </div>
            )}

            {/* 外观设置 */}
            {activeTab === 'appearance' && (
              <div className="pixel-card p-6">
                <h2 className="font-pixel text-lg text-white mb-6">外观设置</h2>
                
                <div className="space-y-6">
                  <div>
                    <label className="block font-pixel text-sm text-white mb-4">主题选择</label>
                    <div className="grid grid-cols-3 gap-4">
                      {[
                        { id: 'pixel', label: '像素风格', icon: '🎮' },
                        { id: 'light', label: '浅色模式', icon: '☀️' },
                        { id: 'dark', label: '深色模式', icon: '🌙' },
                      ].map((t) => (
                        <button
                          key={t.id}
                          onClick={() => setTheme(t.id as any)}
                          className={`pixel-card-sm p-4 text-center transition-all ${
                            theme === t.id
                              ? 'bg-mc-diamond/20 border-mc-diamond'
                              : 'bg-mc-stone hover:bg-mc-stone-light'
                          }`}
                        >
                          <div className="text-3xl mb-2">{t.icon}</div>
                          <div className="font-pixel text-xs text-white">{t.label}</div>
                        </button>
                      ))}
                    </div>
                  </div>

                  <div className="border-t-2 border-black pt-6">
                    <h3 className="font-pixel text-sm text-white mb-4">预览</h3>
                    <div className="pixel-card-sm bg-mc-stone p-4">
                      <div className="flex items-center gap-3 mb-2">
                        <div className="w-10 h-10 bg-mc-grass border-2 border-black flex items-center justify-center text-xl">
                          🧑
                        </div>
                        <div>
                          <div className="font-pixel text-xs text-white">预览用户</div>
                          <div className="font-mono text-xs text-gray-400">这是主题预览</div>
                        </div>
                      </div>
                      <div className="font-mono text-xs text-gray-300">
                        这是当前主题的效果预览，选择不同的主题来查看变化。
                      </div>
                    </div>
                  </div>
                </div>

                <div className="mt-8">
                  <button
                    onClick={() => showToast('外观设置已保存', 'success')}
                    className="pixel-btn bg-mc-grass text-white px-8 py-3 font-pixel text-sm hover:bg-mc-grass-dark"
                  >
                    保存设置
                  </button>
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default Settings;
