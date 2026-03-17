import React, { useState, useEffect, useRef } from 'react';
import { useNavigate } from 'react-router-dom';

interface SearchSuggestion {
  id: string;
  type: 'post' | 'skin' | 'user';
  title: string;
  description?: string;
  icon: string;
}

interface SearchBarProps {
  placeholder?: string;
  className?: string;
}

const SearchBar: React.FC<SearchBarProps> = ({
  placeholder = '搜索帖子、皮肤、用户...',
  className = '',
}) => {
  const [query, setQuery] = useState('');
  const [isOpen, setIsOpen] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const [suggestions, setSuggestions] = useState<SearchSuggestion[]>([]);
  const [searchHistory, setSearchHistory] = useState<string[]>([]);
  const [showHistory, setShowHistory] = useState(false);
  
  const searchRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLInputElement>(null);
  const navigate = useNavigate();

  // 热门搜索
  const hotSearches = [
    '1.20 教程',
    '建筑展示',
    '钻石皮肤',
    '生存指南',
    '材质包',
  ];

  // 模拟搜索建议数据
  const mockSuggestions: SearchSuggestion[] = [
    {
      id: '1',
      type: 'post',
      title: '【教程】1.20 生存模式完美开局指南',
      description: '生存模式必备攻略',
      icon: '💬',
    },
    {
      id: '2',
      type: 'skin',
      title: '钻石战士皮肤',
      description: '酷炫的战士皮肤',
      icon: '🎭',
    },
    {
      id: '3',
      type: 'user',
      title: '方块大师',
      description: '建筑达人',
      icon: '👤',
    },
  ];

  // 从 localStorage 加载搜索历史
  useEffect(() => {
    const history = localStorage.getItem('searchHistory');
    if (history) {
      setSearchHistory(JSON.parse(history));
    }
  }, []);

  // 点击外部关闭下拉菜单
  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (searchRef.current && !searchRef.current.contains(event.target as Node)) {
        setIsOpen(false);
      }
    };

    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  // 搜索函数
  const handleSearch = async (searchQuery: string) => {
    if (!searchQuery.trim()) {
      setSuggestions([]);
      setShowHistory(true);
      return;
    }

    setShowHistory(false);
    setIsLoading(true);

    try {
      // 模拟API调用延迟
      await new Promise(resolve => setTimeout(resolve, 300));
      
      // 过滤建议
      const filtered = mockSuggestions.filter(item =>
        item.title.toLowerCase().includes(searchQuery.toLowerCase())
      );
      
      setSuggestions(filtered);
    } catch (error) {
      console.error('搜索失败:', error);
    } finally {
      setIsLoading(false);
    }
  };

  // 防抖搜索
  useEffect(() => {
    if (query) {
      const timer = setTimeout(() => {
        handleSearch(query);
      }, 300);
      return () => clearTimeout(timer);
    } else {
      setSuggestions([]);
      setShowHistory(true);
    }
  }, [query]);

  // 保存搜索历史
  const saveToHistory = (searchQuery: string) => {
    if (!searchQuery.trim()) return;

    const newHistory = [
      searchQuery,
      ...searchHistory.filter(h => h !== searchQuery),
    ].slice(0, 10);

    setSearchHistory(newHistory);
    localStorage.setItem('searchHistory', JSON.stringify(newHistory));
  };

  // 执行搜索
  const executeSearch = (searchQuery: string = query) => {
    if (!searchQuery.trim()) return;

    saveToHistory(searchQuery);
    setIsOpen(false);
    
    // 导航到搜索结果页面
    navigate(`/forum?search=${encodeURIComponent(searchQuery)}`);
  };

  // 处理建议点击
  const handleSuggestionClick = (suggestion: SearchSuggestion) => {
    setIsOpen(false);
    
    switch (suggestion.type) {
      case 'post':
        navigate(`/forum/${suggestion.id}`);
        break;
      case 'skin':
        navigate(`/skins/${suggestion.id}`);
        break;
      case 'user':
        navigate(`/profile/${suggestion.title}`);
        break;
    }
  };

  // 清除历史记录
  const clearHistory = () => {
    setSearchHistory([]);
    localStorage.removeItem('searchHistory');
  };

  // 移除单个历史记录
  const removeHistoryItem = (item: string) => {
    const newHistory = searchHistory.filter(h => h !== item);
    setSearchHistory(newHistory);
    localStorage.setItem('searchHistory', JSON.stringify(newHistory));
  };

  const getTypeLabel = (type: string) => {
    switch (type) {
      case 'post': return '帖子';
      case 'skin': return '皮肤';
      case 'user': return '用户';
      default: return '';
    }
  };

  const getTypeColor = (type: string) => {
    switch (type) {
      case 'post': return 'bg-mc-diamond';
      case 'skin': return 'bg-mc-gold';
      case 'user': return 'bg-mc-grass';
      default: return 'bg-gray-500';
    }
  };

  return (
    <div ref={searchRef} className={`relative ${className}`}>
      {/* 搜索输入框 */}
      <div className="relative">
        <input
          ref={inputRef}
          type="text"
          value={query}
          onChange={(e) => {
            setQuery(e.target.value);
            setIsOpen(true);
          }}
          onFocus={() => setIsOpen(true)}
          onKeyDown={(e) => {
            if (e.key === 'Enter') {
              executeSearch();
            } else if (e.key === 'Escape') {
              setIsOpen(false);
            }
          }}
          placeholder={placeholder}
          className="w-full bg-mc-stone border-2 border-black px-4 py-3 pl-12 pr-10 font-mono text-sm text-white placeholder-gray-400 focus:border-mc-diamond focus:outline-none"
        />
        
        {/* 搜索图标 */}
        <div className="absolute left-4 top-1/2 transform -translate-y-1/2 text-gray-400">
          🔍
        </div>

        {/* 清除按钮 */}
        {query && (
          <button
            type="button"
            onClick={() => {
              setQuery('');
              setSuggestions([]);
              setShowHistory(true);
              inputRef.current?.focus();
            }}
            className="absolute right-12 top-1/2 transform -translate-y-1/2 text-gray-400 hover:text-white transition-colors"
          >
            ✕
          </button>
        )}

        {/* 加载状态 */}
        {isLoading && (
          <div className="absolute right-4 top-1/2 transform -translate-y-1/2">
            <div className="w-5 h-5 border-2 border-mc-diamond border-t-transparent rounded-full animate-spin"></div>
          </div>
        )}

        {/* 搜索按钮 */}
        <button
          type="button"
          onClick={() => executeSearch()}
          className="absolute right-2 top-1/2 transform -translate-y-1/2 pixel-btn bg-mc-diamond text-mc-stone px-3 py-1 font-pixel text-xs hover:bg-cyan-400"
        >
          搜索
        </button>
      </div>

      {/* 下拉菜单 */}
      {isOpen && (
        <div className="absolute top-full left-0 right-0 mt-2 pixel-card bg-mc-stone z-50 max-h-96 overflow-y-auto">
          {/* 搜索历史 */}
          {showHistory && searchHistory.length > 0 && (
            <div className="p-4">
              <div className="flex items-center justify-between mb-3">
                <span className="font-pixel text-xs text-gray-400">📋 搜索历史</span>
                <button
                  onClick={clearHistory}
                  className="font-mono text-xs text-gray-500 hover:text-red-400 transition-colors"
                >
                  清除
                </button>
              </div>
              <div className="space-y-1">
                {searchHistory.map((item, index) => (
                  <div
                    key={index}
                    className="flex items-center justify-between group px-3 py-2 hover:bg-mc-stone-light cursor-pointer"
                    onClick={() => executeSearch(item)}
                  >
                    <span className="font-mono text-sm text-gray-300">
                      <span className="mr-2 text-gray-500">⏰</span>
                      {item}
                    </span>
                    <button
                      onClick={(e) => {
                        e.stopPropagation();
                        removeHistoryItem(item);
                      }}
                      className="opacity-0 group-hover:opacity-100 text-gray-500 hover:text-red-400 transition-all"
                    >
                      ✕
                    </button>
                  </div>
                ))}
              </div>
              <div className="border-t-2 border-black my-3"></div>
            </div>
          )}

          {/* 热门搜索 */}
          {showHistory && !query && (
            <div className="p-4">
              <span className="font-pixel text-xs text-gray-400 mb-3 block">🔥 热门搜索</span>
              <div className="flex flex-wrap gap-2">
                {hotSearches.map((term, index) => (
                  <button
                    key={index}
                    onClick={() => executeSearch(term)}
                    className="pixel-card-sm bg-mc-stone-light px-3 py-1 font-mono text-xs text-gray-300 hover:bg-mc-diamond hover:text-mc-stone transition-colors"
                  >
                    {term}
                  </button>
                ))}
              </div>
            </div>
          )}

          {/* 搜索建议 */}
          {suggestions.length > 0 && (
            <div className="p-4">
              <span className="font-pixel text-xs text-gray-400 mb-3 block">💡 搜索建议</span>
              <div className="space-y-2">
                {suggestions.map((suggestion) => (
                  <div
                    key={suggestion.id}
                    onClick={() => handleSuggestionClick(suggestion)}
                    className="flex items-start gap-3 px-3 py-3 hover:bg-mc-stone-light cursor-pointer transition-colors"
                  >
                    <div className="w-10 h-10 bg-mc-stone border-2 border-black flex items-center justify-center text-xl flex-shrink-0">
                      {suggestion.icon}
                    </div>
                    <div className="flex-1 min-w-0">
                      <div className="flex items-center gap-2 mb-1">
                        <span className={`${getTypeColor(suggestion.type)} px-2 py-0.5 font-pixel text-xs text-mc-stone border border-black`}>
                          {getTypeLabel(suggestion.type)}
                        </span>
                        <span className="font-mono text-sm text-white truncate">
                          {suggestion.title}
                        </span>
                      </div>
                      {suggestion.description && (
                        <p className="font-mono text-xs text-gray-400 truncate">
                          {suggestion.description}
                        </p>
                      )}
                    </div>
                    <div className="text-mc-diamond text-xl opacity-0 group-hover:opacity-100 transition-opacity">
                      →
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* 无结果 */}
          {query && !isLoading && suggestions.length === 0 && (
            <div className="p-8 text-center">
              <div className="text-4xl mb-3">🔍</div>
              <p className="font-mono text-sm text-gray-400 mb-3">未找到相关结果</p>
              <button
                onClick={() => executeSearch()}
                className="pixel-btn bg-mc-diamond text-mc-stone px-4 py-2 font-pixel text-xs hover:bg-cyan-400"
              >
                搜索 "{query}"
              </button>
            </div>
          )}
        </div>
      )}
    </div>
  );
};

export default SearchBar;
