import React from 'react';
import TopBar from './TopBar';
import BottomNav from './BottomNav';

const AppLayout: React.FC<React.PropsWithChildren> = ({ children }) => {
  return (
    <div className="app-root">
      <TopBar />
      <main className="app-main animate-fade-in">{children}</main>
      <BottomNav />
    </div>
  );
};

export default AppLayout;
