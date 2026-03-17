import React, { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { useAuthStore } from '../stores/useAuthStore';
import { useUIStore } from '../stores/useUIStore';
import api from '../services/api';

const CreatePost: React.FC = () => {
  const navigate = useNavigate();
  const { isAuthenticated, user } = useAuthStore();
  const { showToast } = useUIStore();

  const [formData, setFormData] = useState({
    title: '',
    content: '',
    category: 'discussion' as const,
    tags: '' as string,
  });

  const [isSubmitting, setIsSubmitting] = useState(false);
  const [selectedImages, setSelectedImages] = useState<string[]>([]);
  const [imageFiles, setImageFiles] = useState<File[]>([]);

  const categories = [
    { value: 'discussion', label: '讨论', icon: '💬' },
    { value: 'tutorial', label: '教程', icon: '📚' },
    { value: 'showcase', label: '展示', icon: '🏆' },
    { value: 'resource', label: '资源', icon: '📦' },
    { value: 'help', label: '求助', icon: '❓' },
  ];

  const handleInputChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>
  ) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  const handleImageUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const files = Array.from(e.target.files || []);
    
    if (files.length > 5) {
      showToast('最多只能上传5张图片', 'error');
      return;
    }

    // 预览图片
    const newImages = files.map(file => URL.createObjectURL(file));
    setSelectedImages(prev => [...prev, ...newImages].slice(0, 5));
    setImageFiles(prev => [...prev, ...files].slice(0, 5));
  };

  const removeImage = (index: number) => {
    setSelectedImages(prev => prev.filter((_, i: number) => i !== index));
    setImageFiles(prev => prev.filter((_, i: number) => i !== index));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    if (!formData.title.trim() || formData.title.length < 5) {
      showToast('标题至少需要5个字符', 'error');
      return;
    }

    if (!formData.content.trim() || formData.content.length < 10) {
      showToast('内容至少需要10个字符', 'error');
      return;
    }

    setIsSubmitting(true);

    try {
      // 处理标签
      const tagsArray = formData.tags
        .split(',')
        .map((tag: string) => tag.trim())
        .filter((tag: string) => tag.length > 0)
        .slice(0, 10);

      // 创建帖子
      const response = await api.createPost({
        title: formData.title.trim(),
        content: formData.content.trim(),
        category: formData.category,
        tags: tagsArray,
        images: selectedImages, // 在实际项目中，这里应该是上传后的URL
      });

      if (response.success) {
        showToast('帖子发布成功！', 'success');
        navigate(`/forum/${response.data?._id || response.data?.id}`);
      }
    } catch (error: any) {
      console.error('发布帖子失败:', error);
      showToast(
        error.response?.data?.message || '发布失败，请稍后重试',
        'error'
      );
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleCancel = () => {
    if (formData.title || formData.content) {
      if (window.confirm('确定要离开吗？未保存的内容将会丢失。')) {
        navigate('/forum');
      }
    } else {
      navigate('/forum');
    }
  };

  if (!isAuthenticated) {
    return (
      <div className="min-h-screen py-8">
        <div className="max-w-4xl mx-auto px-4">
          <div className="pixel-card p-8 text-center">
            <div className="text-6xl mb-4">🔒</div>
            <h2 className="font-pixel text-xl text-white mb-4">需要登录</h2>
            <p className="font-mono text-gray-400 mb-6">请先登录后再发布帖子</p>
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

  return (
    <div className="min-h-screen py-8">
      <div className="max-w-4xl mx-auto px-4">
        {/* 页面标题 */}
        <div className="mb-8">
          <h1 className="font-pixel text-2xl text-mc-diamond pixel-text mb-4">
            ✏️ 发布新帖
          </h1>
          <p className="font-mono text-gray-400">
            分享你的想法和创作给社区
          </p>
        </div>

        <form onSubmit={handleSubmit} className="space-y-6">
          {/* 标题输入 */}
          <div className="pixel-card p-6">
            <label className="block font-pixel text-sm text-white mb-2">
              帖子标题 *
            </label>
            <input
              type="text"
              name="title"
              value={formData.title}
              onChange={handleInputChange}
              placeholder="输入一个吸引人的标题..."
              className="w-full bg-mc-stone border-2 border-black px-4 py-3 font-mono text-white placeholder-gray-400 focus:border-mc-diamond focus:outline-none"
              maxLength={100}
            />
            <div className="mt-2 flex justify-between font-mono text-xs text-gray-500">
              <span>{formData.title.length}/100 字符</span>
              <span>至少5个字符</span>
            </div>
          </div>

          {/* 分类选择 */}
          <div className="pixel-card p-6">
            <label className="block font-pixel text-sm text-white mb-4">
              选择分类 *
            </label>
            <div className="grid grid-cols-2 md:grid-cols-5 gap-3">
              {categories.map((category) => (
                <label key={category.value} className="cursor-pointer">
                  <input
                    type="radio"
                    name="category"
                    value={category.value}
                    checked={formData.category === category.value}
                    onChange={handleInputChange}
                    className="sr-only"
                  />
                  <div
                    className={`pixel-card-sm p-4 text-center transition-all ${
                      formData.category === category.value
                        ? 'bg-mc-diamond/20 border-mc-diamond'
                        : 'bg-mc-stone hover:bg-mc-stone-light'
                    }`}
                  >
                    <div className="text-2xl mb-2">{category.icon}</div>
                    <div className="font-pixel text-xs text-white">
                      {category.label}
                    </div>
                  </div>
                </label>
              ))}
            </div>
          </div>

          {/* 内容编辑 */}
          <div className="pixel-card p-6">
            <label className="block font-pixel text-sm text-white mb-2">
              帖子内容 *
            </label>
            <textarea
              name="content"
              value={formData.content}
              onChange={handleInputChange}
              placeholder="在这里写下你的内容..."
              className="w-full bg-mc-stone border-2 border-black px-4 py-3 font-mono text-white placeholder-gray-400 focus:border-mc-diamond focus:outline-none resize-none"
              rows={12}
            />
            <div className="mt-2 flex justify-between font-mono text-xs text-gray-500">
              <span>{formData.content.length} 字符</span>
              <span>至少10个字符</span>
            </div>
          </div>

          {/* 图片上传 */}
          <div className="pixel-card p-6">
            <label className="block font-pixel text-sm text-white mb-4">
              添加图片 (可选)
            </label>
            
            {/* 已选择的图片预览 */}
            {selectedImages.length > 0 && (
              <div className="grid grid-cols-2 md:grid-cols-5 gap-3 mb-4">
                {selectedImages.map((image: string, index: number) => (
                  <div key={index} className="relative">
                    <img
                      src={image}
                      alt={`预览 ${index + 1}`}
                      className="w-full h-24 object-cover border-2 border-black"
                    />
                    <button
                      type="button"
                      onClick={() => removeImage(index)}
                      className="absolute -top-2 -right-2 w-6 h-6 bg-red-500 border-2 border-black flex items-center justify-center text-white hover:bg-red-600"
                    >
                      ×
                    </button>
                  </div>
                ))}
              </div>
            )}

            {/* 上传按钮 */}
            {selectedImages.length < 5 && (
              <label className="cursor-pointer">
                <input
                  type="file"
                  accept="image/*"
                  multiple
                  onChange={handleImageUpload}
                  className="sr-only"
                />
                <div className="pixel-card-sm bg-mc-stone border-2 border-dashed border-gray-600 p-6 text-center hover:border-mc-diamond transition-colors">
                  <div className="text-3xl mb-2">📷</div>
                  <div className="font-pixel text-xs text-white mb-1">
                    点击上传图片
                  </div>
                  <div className="font-mono text-xs text-gray-500">
                    最多5张，支持 JPG、PNG、GIF
                  </div>
                </div>
              </label>
            )}
          </div>

          {/* 标签输入 */}
          <div className="pixel-card p-6">
            <label className="block font-pixel text-sm text-white mb-2">
              标签 (可选)
            </label>
            <input
              type="text"
              name="tags"
              value={formData.tags}
              onChange={handleInputChange}
              placeholder="用逗号分隔多个标签，如：建筑, 教程, 1.20"
              className="w-full bg-mc-stone border-2 border-black px-4 py-3 font-mono text-white placeholder-gray-400 focus:border-mc-diamond focus:outline-none"
            />
            <div className="mt-2 font-mono text-xs text-gray-500">
              用逗号分隔，最多10个标签，每个标签不超过20个字符
            </div>
          </div>

          {/* 提交按钮 */}
          <div className="flex flex-col sm:flex-row gap-4 justify-end">
            <button
              type="button"
              onClick={handleCancel}
              className="pixel-btn bg-mc-stone-light text-white px-8 py-3 font-pixel text-sm hover:bg-mc-stone"
            >
              取消
            </button>
            <button
              type="submit"
              disabled={isSubmitting}
              className="pixel-btn bg-mc-grass text-white px-8 py-3 font-pixel text-sm hover:bg-mc-grass-dark disabled:opacity-50 disabled:cursor-not-allowed"
            >
              {isSubmitting ? '发布中...' : '发布帖子'}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default CreatePost;
