import React from 'react';
import { Outlet } from 'react-router-dom';
import { Sidebar } from './Sidebar';
import { TopNav } from './TopNav';
import { GlobalSearchModal } from '../common/GlobalSearchModal';
import { ThreatDetailModal } from '../threats/ThreatDetailModal';

export const Layout: React.FC = () => {
  return (
    <div className="flex h-screen bg-cyber-darker text-slate-100 overflow-hidden font-sans">
      <Sidebar />
      <div className="flex-1 flex flex-col min-w-0 overflow-hidden">
        <TopNav />
        <main className="flex-1 overflow-y-auto p-4 md:p-6 bg-cyber-darker">
          <Outlet />
        </main>
      </div>
      <GlobalSearchModal />
      <ThreatDetailModal />
    </div>
  );
};
