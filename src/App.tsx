import React, { lazy, Suspense, useEffect } from 'react';
import { Routes, Route, Navigate, useLocation } from 'react-router-dom';
import { useAuthStore } from './stores/useAuthStore';
import { useUIStore } from './stores/useUIStore';
import Navbar from './components/Navbar';
import Footer from './components/Footer';
import SkipLink from './components/common/SkipLink';
import Main from './components/layout/Main';
import LoadingSpinner from './components/common/LoadingSpinner';
import ToastContainer from './components/common/Toast';

// 路由懒加载
const Home = lazy(() => import('./pages/Home'));
const Forum = lazy(() => import('./pages/Forum'));
const PostDetail = lazy(() => import('./pages/PostDetail'));
const CreatePost = lazy(() => import('./pages/CreatePost'));
const Skins = lazy(() => import('./pages/Skins'));
const SkinDetail = lazy(() => import('./pages/SkinDetail'));
const UploadSkin = lazy(() => import('./pages/UploadSkin'));
const Profile = lazy(() => import('./pages/Profile'));
const Settings = lazy(() => import('./pages/Settings'));
const Login = lazy(() => import('./pages/Login'));
const Register = lazy(() => import('./pages/Register'));
const NotFound = lazy(() => import('./pages/NotFound'));

// 受保护的路由组件
const ProtectedRoute = ({ children }: { children: React.ReactNode }) => {
  const { isAuthenticated } = useAuthStore();
  const location = useLocation();
  
  if (!isAuthenticated) {
    return <Navigate to="/login" state={{ from: location }} replace />;
  }
  
  return <>{children}</>;
};

// 仅游客可访问的路由（登录后重定向）
const GuestRoute = ({ children }: { children: React.ReactNode }) => {
  const { isAuthenticated } = useAuthStore();
  
  if (isAuthenticated) {
    return <Navigate to="/" replace />;
  }
  
  return <>{children}</>;
};

// 路由标题管理 - 简化版本，不使用useMatches
const usePageTitle = () => {
  const location = useLocation();
  
  useEffect(() => {
    // 根据路径设置标题
    const pathToTitle: Record<string, string> = {
      '/': '首页',
      '/forum': '社区论坛',
      '/create-post': '发布新帖',
      '/skins': '皮肤库',
      '/upload-skin': '上传皮肤',
      '/settings': '用户设置',
      '/login': '登录',
      '/register': '注册',
    };
    
    // 动态路由匹配
    let title = 'BlockCraft Community';
    
    if (pathToTitle[location.pathname]) {
      title = `${pathToTitle[location.pathname]} | BlockCraft Community`;
    } else if (location.pathname.startsWith('/forum/')) {
      title = '帖子详情 | BlockCraft Community';
    } else if (location.pathname.startsWith('/skins/')) {
      title = '皮肤详情 | BlockCraft Community';
    } else if (location.pathname === '*' || location.pathname === '/404') {
      title = '页面未找到 | BlockCraft Community';
    }
    
    document.title = title;
  }, [location.pathname]);
};

const App: React.FC = () => {
  usePageTitle();
  const { theme } = useUIStore();
  
  // 初始化主题
  useEffect(() => {
    document.documentElement.setAttribute('data-theme', theme);
  }, [theme]);
  
  return (
    <div className="min-h-screen block-pattern">
      <SkipLink />
      <div className="noise-overlay"></div>
      <Navbar />
      <Main>
        <Suspense fallback={
          <div className="min-h-[60vh] flex items-center justify-center">
            <LoadingSpinner size="lg" />
          </div>
        }>
          <Routes>
            {/* 公共页面 */}
            <Route path="/" element={<Home />} />
            <Route path="/forum" element={<Forum />} />
            <Route path="/forum/:id" element={<PostDetail />} />
            <Route path="/skins" element={<Skins />} />
            <Route path="/skins/:id" element={<SkinDetail />} />
            <Route path="/profile/:username" element={<Profile />} />
            
            {/* 受保护的页面 */}
            <Route path="/create-post" element={
              <ProtectedRoute>
                <CreatePost />
              </ProtectedRoute>
            } />
            <Route path="/upload-skin" element={
              <ProtectedRoute>
                <UploadSkin />
              </ProtectedRoute>
            } />
            <Route path="/settings" element={
              <ProtectedRoute>
                <Settings />
              </ProtectedRoute>
            } />
            
            {/* 游客页面 */}
            <Route path="/login" element={
              <GuestRoute>
                <Login />
              </GuestRoute>
            } />
            <Route path="/register" element={
              <GuestRoute>
                <Register />
              </GuestRoute>
            } />
            
            {/* 404页面 */}
            <Route path="*" element={<NotFound />} />
          </Routes>
        </Suspense>
      </Main>
      <Footer />
      <ToastContainer />
    </div>
  );
};

export default App;
