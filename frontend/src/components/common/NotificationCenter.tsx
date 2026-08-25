import React from 'react';
import { Bell, ShieldAlert, Trash2 } from 'lucide-react';
import { useSecurity } from '../../context/SecurityContext';
import { SeverityBadge } from './SeverityBadge';

export const NotificationCenter: React.FC = () => {
  const { notifications, clearNotifications } = useSecurity();

  return (
    <div className="absolute right-0 top-12 w-80 md:w-96 bg-cyber-card border border-cyber-border rounded-xl shadow-2xl z-50 overflow-hidden font-sans">
      <div className="flex items-center justify-between px-4 py-3 bg-slate-900 border-b border-cyber-border">
        <div className="flex items-center space-x-2 text-sm font-semibold text-slate-200">
          <Bell className="w-4 h-4 text-cyan-400" />
          <span>Security Alert Center</span>
          <span className="text-xs px-2 py-0.5 rounded-full bg-cyan-950 text-cyan-400 font-mono">
            {notifications.length}
          </span>
        </div>
        {notifications.length > 0 && (
          <button
            onClick={clearNotifications}
            className="text-xs text-slate-400 hover:text-rose-400 flex items-center transition-colors"
          >
            <Trash2 className="w-3.5 h-3.5 mr-1" /> Clear All
          </button>
        )}
      </div>

      <div className="max-h-80 overflow-y-auto divide-y divide-slate-800/60">
        {notifications.length === 0 ? (
          <div className="py-8 text-center text-xs text-slate-500 font-mono">
            No active security notifications
          </div>
        ) : (
          notifications.map(n => (
            <div key={n.id} className="p-3 bg-slate-900/40 hover:bg-slate-900/80 transition-colors">
              <div className="flex items-start justify-between mb-1">
                <div className="text-xs font-semibold text-slate-200 flex items-center">
                  <ShieldAlert className="w-3.5 h-3.5 text-amber-400 mr-1.5 flex-shrink-0" />
                  {n.title}
                </div>
                <SeverityBadge severity={n.severity} size="sm" />
              </div>
              <p className="text-[11px] text-slate-400 font-mono mt-1 leading-snug">{n.message}</p>
              <div className="text-[10px] text-slate-500 font-mono mt-1 text-right">{n.timestamp}</div>
            </div>
          ))
        )}
      </div>
    </div>
  );
};
