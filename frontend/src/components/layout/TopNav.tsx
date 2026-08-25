import React, { useState } from 'react';
import { Search, Bell } from 'lucide-react';
import { useAuth } from '../../context/AuthContext';
import { useSecurity } from '../../context/SecurityContext';
import { NotificationCenter } from '../common/NotificationCenter';

export const TopNav: React.FC = () => {
  const { user } = useAuth();
  const { setIsSearchOpen, notifications } = useSecurity();
  const [showNotifications, setShowNotifications] = useState(false);

  return (
    <header className="h-16 bg-cyber-dark/80 backdrop-blur-md border-b border-cyber-border px-6 flex items-center justify-between sticky top-0 z-20">
      {/* Global Search Trigger */}
      <button
        onClick={() => setIsSearchOpen(true)}
        className="flex items-center space-x-3 px-4 py-2 bg-slate-900/90 hover:bg-slate-900 border border-cyber-border hover:border-cyan-700/60 rounded-xl text-slate-400 text-xs font-mono w-64 md:w-96 transition-all shadow-inner"
      >
        <Search className="w-4 h-4 text-cyan-400" />
        <span className="flex-1 text-left">Search IP, Threat ID, Device...</span>
        <kbd className="hidden sm:inline-block px-1.5 py-0.5 text-[10px] font-mono bg-slate-800 text-slate-400 rounded border border-slate-700">
          Ctrl+K
        </kbd>
      </button>

      {/* Right Controls */}
      <div className="flex items-center space-x-4">
        {/* System Telemetry Status Indicator */}
        <div className="hidden sm:flex items-center space-x-2 px-3 py-1 rounded-full bg-emerald-950/60 border border-emerald-800/80 text-emerald-400 text-xs font-mono">
          <span className="w-2 h-2 rounded-full bg-emerald-500 animate-ping" />
          <span>SOC ENGINE ONLINE</span>
        </div>

        {/* Notifications Button */}
        <div className="relative">
          <button
            onClick={() => setShowNotifications(!showNotifications)}
            className="relative p-2 rounded-xl text-slate-400 hover:text-slate-100 hover:bg-slate-900 border border-transparent hover:border-slate-800 transition-colors"
            title="Notifications"
          >
            <Bell className="w-5 h-5 text-cyan-400" />
            {notifications.length > 0 && (
              <span className="absolute top-1 right-1 w-4 h-4 bg-rose-600 text-white rounded-full text-[10px] font-bold flex items-center justify-center animate-pulse">
                {notifications.length}
              </span>
            )}
          </button>
          {showNotifications && <NotificationCenter />}
        </div>

        {/* User Badge */}
        <div className="flex items-center space-x-2 pl-2 border-l border-slate-800">
          <div className="w-8 h-8 rounded-lg bg-gradient-to-tr from-cyan-900 to-slate-800 border border-cyan-700 flex items-center justify-center text-cyan-300 font-bold text-xs font-mono">
            {user?.name ? user.name.charAt(0) : 'A'}
          </div>
          <div className="hidden md:block">
            <div className="text-xs font-semibold text-slate-200 leading-tight">{user?.name || 'Operator'}</div>
            <div className="text-[10px] text-cyan-400 font-mono leading-tight">{user?.role || 'Analyst'}</div>
          </div>
        </div>
      </div>
    </header>
  );
};
