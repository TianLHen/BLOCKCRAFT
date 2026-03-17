import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useToast } from '../stores/useUIStore';
import FormField from '../components/common/FormField';
import Button from '../components/common/Button';

const Register: React.FC = () => {
  const [formData, setFormData] = useState({ username: '', email: '', password: '', confirmPassword: '' });
  const [errors, setErrors] = useState<{ username?: string; email?: string; password?: string; confirmPassword?: string }>({});
  const [isLoading, setIsLoading] = useState(false);
  
  const toast = useToast();
  const navigate = useNavigate();
  
  const validate = (): boolean => {
    const newErrors: { username?: string; email?: string; password?: string; confirmPassword?: string } = {};
    
    if (!formData.username) {
      newErrors.username = '请输入用户名';
    } else if (formData.username.length < 3) {
      newErrors.username = '用户名至少3个字符';
    } else if (!/^[a-zA-Z0-9_\u4e00-\u9fa5]+$/.test(formData.username)) {
      newErrors.username = '用户名只能包含字母、数字、下划线和中文';
    }
    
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
    
    if (!formData.confirmPassword) {
      newErrors.confirmPassword = '请确认密码';
    } else if (formData.password !== formData.confirmPassword) {
      newErrors.confirmPassword = '两次输入的密码不一致';
    }
    
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };
  
  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    
    if (!validate()) return;
    
    setIsLoading(true);
    try {
      toast.success('注册成功！请登录');
      navigate('/login');
    } catch (error: any) {
      toast.error(error.message || '注册失败');
    } finally {
      setIsLoading(false);
    }
  };
  
  return (
    <div className="min-h-[80vh] flex items-center justify-center py-8">
      <div className="pixel-card p-8 max-w-md w-full mx-4">
        <h1 className="font-pixel text-xl text-mc-diamond pixel-text mb-6 text-center">
          🎮 注册
        </h1>
        
        <form onSubmit={handleSubmit} className="space-y-4">
          <FormField label="用户名" error={errors.username} required>
            <input
              type="text"
              value={formData.username}
              onChange={(e) => setFormData({ ...formData, username: e.target.value })}
              className="w-full bg-mc-stone border-2 border-black px-4 py-3 font-mono text-sm text-white placeholder-gray-400"
              placeholder="Steve_Pro"
            />
          </FormField>
          
          <FormField label="邮箱" error={errors.email} required>
            <input
              type="email"
              value={formData.email}
              onChange={(e) => setFormData({ ...formData, email: e.target.value })}
              className="w-full bg-mc-stone border-2 border-black px-4 py-3 font-mono text-sm text-white placeholder-gray-400"
              placeholder="your@email.com"
            />
          </FormField>
          
          <FormField label="密码" error={errors.password} required hint="至少6个字符">
            <input
              type="password"
              value={formData.password}
              onChange={(e) => setFormData({ ...formData, password: e.target.value })}
              className="w-full bg-mc-stone border-2 border-black px-4 py-3 font-mono text-sm text-white placeholder-gray-400"
              placeholder="••••••••"
            />
          </FormField>
          
          <FormField label="确认密码" error={errors.confirmPassword} required>
            <input
              type="password"
              value={formData.confirmPassword}
              onChange={(e) => setFormData({ ...formData, confirmPassword: e.target.value })}
              className="w-full bg-mc-stone border-2 border-black px-4 py-3 font-mono text-sm text-white placeholder-gray-400"
              placeholder="••••••••"
            />
          </FormField>
          
          <Button type="submit" loading={isLoading} className="w-full">
            注册
          </Button>
        </form>
        
        <div className="mt-6 text-center">
          <p className="font-mono text-sm text-gray-400">
            已有账号？
            <Link to="/login" className="text-mc-diamond hover:underline ml-1">
              立即登录
            </Link>
          </p>
        </div>
      </div>
    </div>
  );
};

export default Register;
