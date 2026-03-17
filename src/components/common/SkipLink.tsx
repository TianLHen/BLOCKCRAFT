import React from 'react';

const SkipLink: React.FC = () => (
  <a
    href="#main-content"
    className="sr-only focus:not-sr-only focus:absolute focus:top-4 focus:left-4 z-50 pixel-btn bg-mc-diamond text-mc-stone px-4 py-2"
  >
    跳转到主要内容
  </a>
);

export default SkipLink;
