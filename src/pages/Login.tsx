import React, { useState } from 'react';
import { Link, useNavigate, useLocation } from 'react-router-dom';
import { useAuthStore } from '../stores/useAuthStore';
import { useToast } from '../stores/useUIStore';
import FormField from '../components/common/FormField';
import Button from '../components/common/Button';

const Login: React.FC = () => {
  const [formData, setFormData] = useState({ email: '', password: '' });
  const [errors, setErrors] = useState<{ email?: string; password?: string }>({});
  const [isLoading, setIsLoading] = useState(false);
  
  const { login } = useAuthStore();
  const toast = useToast();
  const navigate = useNavigate();
  const location = useLocation();
  
  const from = (location.state as any)?.from?.pathname || '/';
  
  const validate = (): boolean => {
    const newErrors: { email?: string; password?: string } = {};
    
    if (!formData.email) {
      newErrors.email = '请输入邮箱';
    } else if (!/\S+@\S+\.\S+/.test(formData.email)) {
      newErrors.email = '请输入有效的邮箱';
    }
    
    if (!formData.password) {
      newErrors.password = '请输入密码';
    } else if (formData.password.length < 6) {
      newErrors.password = '密码至少6个字符';
    }
    
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };
  
  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    
    if (!validate()) return;
    
    setIsLoading(true);
    try {
      await login(formData);
      toast.success('登录成功！');
      navigate(from, { replace: true });
    } catch (error: any) {
      toast.error(error.message || '登录失败');
    } finally {
      setIsLoading(false);
    }
  };
  
  return (
    <div className="min-h-[80vh] flex items-center justify-center py-8">
      <div className="pixel-card p-8 max-w-md w-full mx-4">
        <h1 className="font-pixel text-xl text-mc-diamond pixel-text mb-6 text-center">
          🎮 登录
        </h1>
        
        <form onSubmit={handleSubmit} className="space-y-4">
          <FormField label="邮箱" error={errors.email} required>
            <input
              type="email"
              value={formData.email}
              onChange={(e) => setFormData({ ...formData, email: e.target.value })}
              className="w-full bg-mc-stone border-2 border-black px-4 py-3 font-mono text-sm text-white placeholder-gray-400"
              placeholder="your@email.com"
            />
          </FormField>
          
          <FormField label="密码" error={errors.password} required>
            <input
              type="password"
              value={formData.password}
              onChange={(e) => setFormData({ ...formData, password: e.target.value })}
              className="w-full bg-mc-stone border-2 border-black px-4 py-3 font-mono text-sm text-white placeholder-gray-400"
              placeholder="••••••••"
            />
          </FormField>
          
          <Button type="submit" loading={isLoading} className="w-full">
            登录
          </Button>
        </form>
        
        <div className="mt-6 text-center">
          <p className="font-mono text-sm text-gray-400">
            还没有账号？
            <Link to="/register" className="text-mc-diamond hover:underline ml-1">
              立即注册
            </Link>
          </p>
        </div>
      </div>
    </div>
  );
};

export default Login;
