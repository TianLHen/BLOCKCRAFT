import React, { useState, useRef } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuthStore } from '../stores/useAuthStore';
import { useUIStore } from '../stores/useUIStore';

const UploadSkin: React.FC = () => {
  const navigate = useNavigate();
  const { isAuthenticated } = useAuthStore();
  const { showToast } = useUIStore();
  const fileInputRef = useRef<HTMLInputElement>(null);

  const [formData, setFormData] = useState({
    name: '',
    description: '',
    category: 'original' as const,
    tags: '',
  });

  const [selectedFile, setSelectedFile] = useState<File | null>(null);
  const [previewUrl, setPreviewUrl] = useState<string | null>(null);
  const [isDragging, setIsDragging] = useState(false);
  const [isUploading, setIsUploading] = useState(false);

  const categories = [
    { value: 'warrior', label: '战士', icon: '⚔️' },
    { value: 'magic', label: '魔法', icon: '🧙' },
    { value: 'animal', label: '动物', icon: '🐾' },
    { value: 'anime', label: '动漫', icon: '🎌' },
    { value: 'movie', label: '影视', icon: '🎬' },
    { value: 'game', label: '游戏', icon: '🎮' },
    { value: 'original', label: '原创', icon: '✨' },
  ];

  const handleInputChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>
  ) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  const handleFileSelect = (file: File) => {
    // 验证文件类型
    if (!file.type.startsWith('image/')) {
      showToast('请选择图片文件', 'error');
      return;
    }

    // 验证文件大小（最大5MB）
    if (file.size > 5 * 1024 * 1024) {
      showToast('文件大小不能超过5MB', 'error');
      return;
    }

    setSelectedFile(file);
    
    // 创建预览
    const reader = new FileReader();
    reader.onload = (e) => {
      setPreviewUrl(e.target?.result as string);
    };
    reader.readAsDataURL(file);
  };

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      handleFileSelect(file);
    }
  };

  const handleDragOver = (e: React.DragEvent) => {
    e.preventDefault();
    setIsDragging(true);
  };

  const handleDragLeave = (e: React.DragEvent) => {
    e.preventDefault();
    setIsDragging(false);
  };

  const handleDrop = (e: React.DragEvent) => {
    e.preventDefault();
    setIsDragging(false);
    
    const file = e.dataTransfer.files?.[0];
    if (file) {
      handleFileSelect(file);
    }
  };

  const removeFile = () => {
    setSelectedFile(null);
    setPreviewUrl(null);
    if (fileInputRef.current) {
      fileInputRef.current.value = '';
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    if (!formData.name.trim() || formData.name.length < 2) {
      showToast('皮肤名称至少需要2个字符', 'error');
      return;
    }

    if (!selectedFile) {
      showToast('请选择要上传的皮肤文件', 'error');
      return;
    }

    setIsUploading(true);

    try {
      // 处理标签
      const tagsArray = formData.tags
        .split(',')
        .map(tag => tag.trim())
        .filter(tag => tag.length > 0)
        .slice(0, 10);

      // 创建FormData
      const formDataToSend = new FormData();
      formDataToSend.append('skin', selectedFile);
      formDataToSend.append('name', formData.name.trim());
      formDataToSend.append('description', formData.description.trim());
      formDataToSend.append('category', formData.category);
      formDataToSend.append('tags', tagsArray.join(','));

      // 这里应该调用API上传皮肤
      // const response = await api.post('/api/skins/upload', formDataToSend, {
      //   headers: { 'Content-Type': 'multipart/form-data' },
      // });

      // 模拟上传成功
      await new Promise(resolve => setTimeout(resolve, 2000));

      showToast('皮肤上传成功！', 'success');
      navigate('/skins');
    } catch (error: any) {
      console.error('上传皮肤失败:', error);
      showToast(
        error.response?.data?.message || '上传失败，请稍后重试',
        'error'
      );
    } finally {
      setIsUploading(false);
    }
  };

  const handleCancel = () => {
    if (formData.name || selectedFile) {
      if (window.confirm('确定要离开吗？未保存的内容将会丢失。')) {
        navigate('/skins');
      }
    } else {
      navigate('/skins');
    }
  };

  if (!isAuthenticated) {
    return (
      <div className="min-h-screen py-8">
        <div className="max-w-4xl mx-auto px-4">
          <div className="pixel-card p-8 text-center">
            <div className="text-6xl mb-4">🔒</div>
            <h2 className="font-pixel text-xl text-white mb-4">需要登录</h2>
            <p className="font-mono text-gray-400 mb-6">请先登录后再上传皮肤</p>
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
          <h1 className="font-pixel text-2xl text-mc-gold pixel-text mb-4">
            🎨 上传皮肤
          </h1>
          <p className="font-mono text-gray-400">
            分享你的皮肤创作给社区
          </p>
        </div>

        <form onSubmit={handleSubmit} className="space-y-6">
          {/* 皮肤文件上传 */}
          <div className="pixel-card p-6">
            <label className="block font-pixel text-sm text-white mb-4">
              皮肤文件 *
            </label>

            {!selectedFile ? (
              <div
                onDragOver={handleDragOver}
                onDragLeave={handleDragLeave}
                onDrop={handleDrop}
                onClick={() => fileInputRef.current?.click()}
                className={`cursor-pointer pixel-card-sm p-12 text-center transition-all ${
                  isDragging
                    ? 'bg-mc-gold/20 border-mc-gold'
                    : 'bg-mc-stone border-dashed border-gray-600 hover:border-mc-gold'
                }`}
              >
                <input
                  ref={fileInputRef}
                  type="file"
                  accept="image/png,image/jpeg,image/jpg"
                  onChange={handleFileChange}
                  className="sr-only"
                />
                <div className="text-5xl mb-4">📁</div>
                <div className="font-pixel text-sm text-white mb-2">
                  点击或拖拽文件到这里
                </div>
                <div className="font-mono text-xs text-gray-500">
                  支持 PNG、JPG 格式，最大 5MB
                </div>
                <div className="font-mono text-xs text-gray-600 mt-2">
                  推荐尺寸：64x64 或 128x128 像素
                </div>
              </div>
            ) : (
              <div className="pixel-card-sm p-6">
                <div className="flex flex-col md:flex-row gap-6 items-center">
                  {/* 预览 */}
                  <div className="flex-shrink-0">
                    {previewUrl && (
                      <div className="w-32 h-32 bg-mc-stone border-4 border-black flex items-center justify-center overflow-hidden">
                        <img
                          src={previewUrl}
                          alt="皮肤预览"
                          className="max-w-full max-h-full object-contain"
                        />
                      </div>
                    )}
                  </div>

                  {/* 文件信息 */}
                  <div className="flex-1 text-center md:text-left">
                    <div className="font-pixel text-sm text-white mb-1">
                      {selectedFile.name}
                    </div>
                    <div className="font-mono text-xs text-gray-500 mb-2">
                      {(selectedFile.size / 1024).toFixed(2)} KB
                    </div>
                    <div className="font-mono text-xs text-gray-600 mb-4">
                      {selectedFile.type}
                    </div>
                    <button
                      type="button"
                      onClick={removeFile}
                      className="pixel-btn bg-red-500 text-white px-4 py-2 font-pixel text-xs hover:bg-red-600"
                    >
                      移除文件
                    </button>
                  </div>
                </div>
              </div>
            )}
          </div>

          {/* 皮肤名称 */}
          <div className="pixel-card p-6">
            <label className="block font-pixel text-sm text-white mb-2">
              皮肤名称 *
            </label>
            <input
              type="text"
              name="name"
              value={formData.name}
              onChange={handleInputChange}
              placeholder="给你的皮肤起个名字..."
              className="w-full bg-mc-stone border-2 border-black px-4 py-3 font-mono text-white placeholder-gray-400 focus:border-mc-gold focus:outline-none"
              maxLength={50}
            />
            <div className="mt-2 flex justify-between font-mono text-xs text-gray-500">
              <span>{formData.name.length}/50 字符</span>
              <span>至少2个字符</span>
            </div>
          </div>

          {/* 分类选择 */}
          <div className="pixel-card p-6">
            <label className="block font-pixel text-sm text-white mb-4">
              选择分类 *
            </label>
            <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-7 gap-3">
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
                        ? 'bg-mc-gold/20 border-mc-gold'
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

          {/* 描述 */}
          <div className="pixel-card p-6">
            <label className="block font-pixel text-sm text-white mb-2">
              皮肤描述 (可选)
            </label>
            <textarea
              name="description"
              value={formData.description}
              onChange={handleInputChange}
              placeholder="描述一下你的皮肤..."
              className="w-full bg-mc-stone border-2 border-black px-4 py-3 font-mono text-white placeholder-gray-400 focus:border-mc-gold focus:outline-none resize-none"
              rows={4}
              maxLength={500}
            />
            <div className="mt-2 flex justify-between font-mono text-xs text-gray-500">
              <span>{formData.description.length}/500 字符</span>
              <span>介绍一下你的创作灵感</span>
            </div>
          </div>

          {/* 标签 */}
          <div className="pixel-card p-6">
            <label className="block font-pixel text-sm text-white mb-2">
              标签 (可选)
            </label>
            <input
              type="text"
              name="tags"
              value={formData.tags}
              onChange={handleInputChange}
              placeholder="用逗号分隔多个标签，如：战士, 蓝色, 原创"
              className="w-full bg-mc-stone border-2 border-black px-4 py-3 font-mono text-white placeholder-gray-400 focus:border-mc-gold focus:outline-none"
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
              disabled={isUploading || !selectedFile}
              className="pixel-btn bg-mc-gold text-mc-stone px-8 py-3 font-pixel text-sm hover:bg-yellow-400 disabled:opacity-50 disabled:cursor-not-allowed"
            >
              {isUploading ? '上传中...' : '上传皮肤'}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default UploadSkin;
