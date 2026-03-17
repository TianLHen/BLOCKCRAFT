import React from 'react';

interface MainProps {
  children: React.ReactNode;
}

const Main: React.FC<MainProps> = ({ children }) => (
  <main id="main-content" className="pt-20" tabIndex={-1}>
    {children}
  </main>
);

export default Main;
