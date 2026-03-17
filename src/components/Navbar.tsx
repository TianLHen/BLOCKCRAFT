import React, { useState } from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import { useAuthStore } from '../stores/useAuthStore';
import { useUIStore } from '../stores/useUIStore';
import SearchBar from './common/SearchBar';

const Navbar: React.FC = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [isUserMenuOpen, setIsUserMenuOpen] = useState(false);
  const location = useLocation();
  const navigate = useNavigate();
  const { isAuthenticated, user, logout } = useAuthStore();
  const { showToast } = useUIStore();

  const navItems = [
    { path: '/', label: '首页', icon: '🏠' },
    { path: '/forum', label: '论坛', icon: '💬' },
    { path: '/skins', label: '皮肤库', icon: '🎭' },
  ];

  const isActive = (path: string) => location.pathname === path;

  const handleLogout = () => {
    logout();
    showToast('已退出登录', 'success');
    navigate('/');
    setIsUserMenuOpen(false);
    setIsMenuOpen(false);
  };

  return (
    <nav className="fixed top-0 left-0 right-0 z-50 bg-mc-stone border-b-4 border-black">
      <div className="max-w-7xl mx-auto px-4">
        <div className="flex items-center justify-between h-20">
          {/* Logo */}
          <Link to="/" className="flex items-center space-x-3 group">
            <div className="w-12 h-12 bg-mc-grass border-4 border-black shadow-pixel-sm flex items-center justify-center text-2xl group-hover:animate-bounce-pixel">
              ⛏️
            </div>
            <div>
              <h1 className="font-pixel text-sm text-mc-grass pixel-text">BLOCKCRAFT</h1>
              <p className="font-mono text-xs text-gray-400">Community</p>
            </div>
          </Link>

          {/* Desktop Navigation */}
          <div className="hidden md:flex items-center space-x-2">
            {navItems.map((item) => (
              <Link
                key={item.path}
                to={item.path}
                className={`px-4 py-2 font-mono text-sm border-2 border-black transition-all ${
                  isActive(item.path)
                    ? 'bg-mc-grass text-white shadow-pixel-sm'
                    : 'bg-mc-stone-light text-gray-300 hover:bg-mc-grass hover:text-white hover:shadow-pixel-sm'
                }`}
              >
                <span className="mr-2">{item.icon}</span>
                {item.label}
              </Link>
            ))}
          </div>

          {/* Right Side */}
          <div className="hidden md:flex items-center space-x-4">
            {/* Search */}
            <SearchBar className="w-64" />

            {/* User Menu */}
            {isAuthenticated ? (
              <div className="relative">
                <button
                  onClick={() => setIsUserMenuOpen(!isUserMenuOpen)}
                  className="pixel-btn bg-mc-diamond text-mc-stone px-4 py-2 font-pixel text-xs hover:bg-cyan-400 flex items-center gap-2"
                >
                  <span>{user?.avatar || '🧑'}</span>
                  <span>{user?.username}</span>
                  <span className="text-xs">▼</span>
                </button>

                {/* Dropdown Menu */}
                {isUserMenuOpen && (
                  <div className="absolute right-0 top-full mt-2 w-48 pixel-card bg-mc-stone p-2 z-50">
                    <div className="space-y-1">
                      <Link
                        to={`/profile/${user?.username}`}
                        onClick={() => setIsUserMenuOpen(false)}
                        className="block px-4 py-2 font-mono text-sm text-white hover:bg-mc-stone-light"
                      >
                        👤 个人资料
                      </Link>
                      <Link
                        to="/create-post"
                        onClick={() => setIsUserMenuOpen(false)}
                        className="block px-4 py-2 font-mono text-sm text-white hover:bg-mc-stone-light"
                      >
                        ✏️ 发布帖子
                      </Link>
                      <Link
                        to="/upload-skin"
                        onClick={() => setIsUserMenuOpen(false)}
                        className="block px-4 py-2 font-mono text-sm text-white hover:bg-mc-stone-light"
                      >
                        🎨 上传皮肤
                      </Link>
                      <Link
                        to="/settings"
                        onClick={() => setIsUserMenuOpen(false)}
                        className="block px-4 py-2 font-mono text-sm text-white hover:bg-mc-stone-light"
                      >
                        ⚙️ 设置
                      </Link>
                      <div className="border-t-2 border-black my-1"></div>
                      <button
                        onClick={handleLogout}
                        className="w-full text-left px-4 py-2 font-mono text-sm text-red-400 hover:bg-mc-stone-light"
                      >
                        🚪 退出登录
                      </button>
                    </div>
                  </div>
                )}
              </div>
            ) : (
              <div className="flex items-center gap-2">
                <Link
                  to="/login"
                  className="pixel-btn bg-mc-diamond text-mc-stone px-4 py-2 font-pixel text-xs hover:bg-cyan-400"
                >
                  登录
                </Link>
                <Link
                  to="/register"
                  className="pixel-btn bg-mc-grass text-white px-4 py-2 font-pixel text-xs hover:bg-mc-grass-dark"
                >
                  注册
                </Link>
              </div>
            )}
          </div>

          {/* Mobile Menu Button */}
          <button
            onClick={() => setIsMenuOpen(!isMenuOpen)}
            className="md:hidden pixel-btn bg-mc-grass p-3"
          >
            {isMenuOpen ? '✕' : '☰'}
          </button>
        </div>

        {/* Mobile Menu */}
        {isMenuOpen && (
          <div className="md:hidden py-4 space-y-3 border-t-4 border-black">
            {navItems.map((item) => (
              <Link
                key={item.path}
                to={item.path}
                onClick={() => setIsMenuOpen(false)}
                className={`block px-4 py-3 font-mono text-sm border-2 border-black ${
                  isActive(item.path)
                    ? 'bg-mc-grass text-white'
                    : 'bg-mc-stone-light text-gray-300'
                }`}
              >
                <span className="mr-2">{item.icon}</span>
                {item.label}
              </Link>
            ))}
            
            {/* Mobile User Menu */}
            {isAuthenticated && (
              <div className="border-t-2 border-black pt-3 space-y-2">
                <Link
                  to={`/profile/${user?.username}`}
                  onClick={() => setIsMenuOpen(false)}
                  className="block px-4 py-3 font-mono text-sm text-white bg-mc-stone-light"
                >
                  👤 个人资料
                </Link>
                <Link
                  to="/create-post"
                  onClick={() => setIsMenuOpen(false)}
                  className="block px-4 py-3 font-mono text-sm text-white bg-mc-stone-light"
                >
                  ✏️ 发布帖子
                </Link>
                <Link
                  to="/upload-skin"
                  onClick={() => setIsMenuOpen(false)}
                  className="block px-4 py-3 font-mono text-sm text-white bg-mc-stone-light"
                >
                  🎨 上传皮肤
                </Link>
                <Link
                  to="/settings"
                  onClick={() => setIsMenuOpen(false)}
                  className="block px-4 py-3 font-mono text-sm text-white bg-mc-stone-light"
                >
                  ⚙️ 设置
                </Link>
              </div>
            )}

            <div className="px-4 pt-4 space-y-3">
              <SearchBar />
              {isAuthenticated ? (
                <button
                  onClick={handleLogout}
                  className="w-full pixel-btn bg-red-500 text-white px-6 py-3 font-pixel text-xs"
                >
                  退出登录
                </button>
              ) : (
                <div className="flex flex-col gap-2">
                  <Link
                    to="/login"
                    onClick={() => setIsMenuOpen(false)}
                    className="w-full pixel-btn bg-mc-diamond text-mc-stone px-6 py-3 font-pixel text-xs text-center"
                  >
                    登录
                  </Link>
                  <Link
                    to="/register"
                    onClick={() => setIsMenuOpen(false)}
                    className="w-full pixel-btn bg-mc-grass text-white px-6 py-3 font-pixel text-xs text-center"
                  >
                    注册
                  </Link>
                </div>
              )}
            </div>
          </div>
        )}
      </div>
    </nav>
  );
};

export default Navbar;
