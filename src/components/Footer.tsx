import React from 'react';
import { Link } from 'react-router-dom';

const Footer: React.FC = () => {
  return (
    <footer className="bg-mc-stone border-t-4 border-black mt-20">
      <div className="max-w-7xl mx-auto px-4 py-12">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          {/* Logo Section */}
          <div className="md:col-span-1">
            <div className="flex items-center space-x-3 mb-4">
              <div className="w-10 h-10 bg-mc-grass border-2 border-black flex items-center justify-center text-xl">
                ⛏️
              </div>
              <div>
                <h3 className="font-pixel text-xs text-mc-grass pixel-text">BLOCKCRAFT</h3>
                <p className="font-mono text-xs text-gray-400">Community</p>
              </div>
            </div>
            <p className="font-mono text-sm text-gray-400">
              最大的中文我的世界玩家社区，分享你的创造与冒险！
            </p>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="font-pixel text-xs text-mc-diamond pixel-text mb-4">快速链接</h4>
            <ul className="space-y-2">
              {['首页', '论坛', '皮肤库', '服务器', '资源下载'].map((item, index) => (
                <li key={index}>
                  <Link
                    to="#"
                    className="font-mono text-sm text-gray-400 hover:text-mc-grass transition-colors"
                  >
                    {item}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Community */}
          <div>
            <h4 className="font-pixel text-xs text-mc-diamond pixel-text mb-4">社区</h4>
            <ul className="space-y-2">
              {['关于我们', '使用条款', '隐私政策', '帮助中心', '联系我们'].map((item, index) => (
                <li key={index}>
                  <Link
                    to="#"
                    className="font-mono text-sm text-gray-400 hover:text-mc-grass transition-colors"
                  >
                    {item}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Social */}
          <div>
            <h4 className="font-pixel text-xs text-mc-diamond pixel-text mb-4">关注我们</h4>
            <div className="flex space-x-3 mb-4">
              {['🐦', '💬', '📺', '🎮'].map((icon, index) => (
                <a
                  key={index}
                  href="#"
                  className="w-10 h-10 bg-mc-stone-light border-2 border-black flex items-center justify-center text-lg hover:bg-mc-grass transition-colors"
                >
                  {icon}
                </a>
              ))}
            </div>
            <div className="bg-mc-stone-light border-2 border-black p-3">
              <p className="font-mono text-xs text-gray-400 mb-2">订阅更新</p>
              <div className="flex">
                <input
                  type="email"
                  placeholder="邮箱地址"
                  className="flex-1 bg-mc-stone border border-black px-2 py-1 font-mono text-xs text-white placeholder-gray-500"
                />
                <button className="bg-mc-grass border border-black px-3 py-1 font-mono text-xs text-white ml-1 hover:bg-mc-grass-dark">
                  订阅
                </button>
              </div>
            </div>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="border-t-4 border-black mt-12 pt-6 flex flex-col md:flex-row justify-between items-center">
          <p className="font-mono text-xs text-gray-500">
            © 2024 BlockCraft Community. All rights reserved.
          </p>
          <p className="font-mono text-xs text-gray-500 mt-2 md:mt-0">
            与 Mojang/Microsoft 无关联 | 我的世界是 Mojang 的商标
          </p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
