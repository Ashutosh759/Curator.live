import React from 'react';
import AnnouncementToast from '../components/AnnouncementToast';
import SidebarMenu from '../components/SidebarMenu';

const MainLayout = ({ children }) => {
  return (
    <div className="relative min-h-screen bg-slate-50">
      <SidebarMenu />
      <AnnouncementToast />
      <div className="w-full">
        {children}
      </div>
    </div>
  );
};

export default MainLayout;
