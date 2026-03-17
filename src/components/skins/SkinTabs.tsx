import React from 'react';

interface SkinTabsProps {
  activeTab: string;
  onTabChange: (tab: string) => void;
}

const tabs = [
  { id: 'all', label: '全部', icon: '🎮' },
  { id: 'warrior', label: '战士', icon: '⚔️' },
  { id: 'magic', label: '魔法', icon: '✨' },
  { id: 'animal', label: '动物', icon: '🐾' },
  { id: 'anime', label: '动漫', icon: '🎨' },
  { id: 'movie', label: '影视', icon: '🎬' },
  { id: 'game', label: '游戏', icon: '🎯' },
  { id: 'original', label: '原创', icon: '⭐' },
];

const SkinTabs: React.FC<SkinTabsProps> = ({ activeTab, onTabChange }) => {
  return (
    <div className="flex flex-wrap gap-2">
      {tabs.map((tab) => (
        <button
          key={tab.id}
          onClick={() => onTabChange(tab.id)}
          className={`px-4 py-2 font-mono text-sm border-2 border-black transition-all ${
            activeTab === tab.id
              ? 'bg-mc-diamond text-mc-stone shadow-pixel-sm'
              : 'bg-mc-stone-light text-gray-300 hover:bg-mc-stone'
          }`}
        >
          <span className="mr-2">{tab.icon}</span>
          {tab.label}
        </button>
      ))}
    </div>
  );
};

export default SkinTabs;
