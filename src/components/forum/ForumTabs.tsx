import React from 'react';

interface ForumTabsProps {
  activeTab: string;
  onTabChange: (tab: string) => void;
}

const tabs = [
  { id: 'all', label: '全部', icon: '📋' },
  { id: 'discussion', label: '讨论', icon: '💬' },
  { id: 'tutorial', label: '教程', icon: '📚' },
  { id: 'showcase', label: '展示', icon: '🏗️' },
  { id: 'resource', label: '资源', icon: '📦' },
  { id: 'help', label: '求助', icon: '❓' },
];

const ForumTabs: React.FC<ForumTabsProps> = ({ activeTab, onTabChange }) => {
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

export default ForumTabs;
