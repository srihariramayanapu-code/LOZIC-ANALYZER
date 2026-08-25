import React, { useState } from 'react';
import { NavLink } from 'react-router-dom';
import {
  LayoutDashboard,
  FileSearch,
  ShieldAlert,
  FileText,
  Cpu,
  Globe,
  Radio,
  BarChart3,
  Settings,
  ChevronLeft,
  ChevronRight,
  ShieldCheck,
  LogOut
} from 'lucide-react';
import { useAuth } from '../../context/AuthContext';

export const Sidebar: React.FC = () => {
  const [collapsed, setCollapsed] = useState(false);
  const { user, logout } = useAuth();

  const navItems = [
    { label: 'Dashboard', path: '/dashboard', icon: LayoutDashboard },
    { label: 'Log Analyzer', path: '/analyzer', icon: FileSearch },
    { label: 'Threats', path: '/threats', icon: ShieldAlert },
    { label: 'Incidents', path: '/incidents', icon: FileText },
    { label: 'Industrial Assets', path: '/assets', icon: Cpu },
    { label: 'IP Intelligence', path: '/ip-intel', icon: Globe },
    { label: 'Live Monitoring', path: '/live', icon: Radio },
    { label: 'Security Reports', path: '/reports', icon: BarChart3 },
    { label: 'Settings', path: '/settings', icon: Settings }
  ];

  return (
    <aside
      className={`relative flex flex-col bg-cyber-darker border-r border-cyber-border transition-all duration-300 z-30 select-none ${
        collapsed ? 'w-20' : 'w-64'
      }`}
    >
      {/* Brand Header */}
      <div className="flex items-center justify-between h-16 px-4 border-b border-cyber-border">
        {!collapsed ? (
          <div className="flex items-center space-x-2">
            <div className="p-2 rounded-lg bg-cyan-950 border border-cyan-700/80 text-cyan-400">
              <ShieldCheck className="w-6 h-6 animate-pulse-slow" />
            </div>
            <div>
              <div className="text-xs font-mono tracking-widest text-cyan-400 uppercase font-bold">Industrial SOC</div>
              <div className="text-sm font-bold text-slate-100 leading-none">Log Analyzer</div>
            </div>
          </div>
        ) : (
          <div className="mx-auto p-2 rounded-lg bg-cyan-950 border border-cyan-700/80 text-cyan-400">
            <ShieldCheck className="w-6 h-6" />
          </div>
        )}
        <button
          onClick={() => setCollapsed(!collapsed)}
          className="p-1.5 rounded-lg text-slate-400 hover:text-slate-100 hover:bg-slate-800 transition-colors"
          title={collapsed ? 'Expand Sidebar' : 'Collapse Sidebar'}
        >
          {collapsed ? <ChevronRight className="w-5 h-5" /> : <ChevronLeft className="w-5 h-5" />}
        </button>
      </div>

      {/* Navigation Links */}
      <nav className="flex-1 px-3 py-4 space-y-1 overflow-y-auto">
        {navItems.map((item) => {
          const Icon = item.icon;
          return (
            <NavLink
              key={item.path}
              to={item.path}
              className={({ isActive }) =>
                `flex items-center px-3 py-2.5 rounded-lg font-medium text-sm transition-all group ${
                  isActive
                    ? 'bg-gradient-to-r from-cyan-950/80 to-slate-900 text-cyan-400 border border-cyan-800/80 shadow-md shadow-cyan-950/50'
                    : 'text-slate-400 hover:text-slate-200 hover:bg-slate-900/60'
                }`
              }
            >
              <Icon className={`w-5 h-5 flex-shrink-0 transition-transform group-hover:scale-110 ${collapsed ? 'mx-auto' : 'mr-3'}`} />
              {!collapsed && <span>{item.label}</span>}
            </NavLink>
          );
        })}
      </nav>

      {/* User Info & Logout Footer */}
      <div className="p-3 border-t border-cyber-border bg-slate-950/60">
        {!collapsed ? (
          <div className="flex items-center justify-between">
            <div className="truncate mr-2">
              <div className="text-xs font-bold text-slate-200 truncate">{user?.name || 'SOC Operator'}</div>
              <div className="text-[10px] font-mono text-cyan-400 truncate">{user?.role || 'Security Analyst'}</div>
            </div>
            <button
              onClick={logout}
              className="p-2 text-slate-400 hover:text-rose-400 hover:bg-slate-900 rounded-lg transition-colors"
              title="Sign Out"
            >
              <LogOut className="w-4 h-4" />
            </button>
          </div>
        ) : (
          <button
            onClick={logout}
            className="w-full flex justify-center p-2 text-slate-400 hover:text-rose-400 hover:bg-slate-900 rounded-lg transition-colors"
            title="Sign Out"
          >
            <LogOut className="w-5 h-5" />
          </button>
        )}
      </div>
    </aside>
  );
};
