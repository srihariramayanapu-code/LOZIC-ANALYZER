import React from 'react';
import { Settings, User, Shield, Server } from 'lucide-react';
import { useAuth } from '../context/AuthContext';

export const SettingsPage: React.FC = () => {
  const { user } = useAuth();

  return (
    <div className="space-y-6 font-sans max-w-4xl">
      <div className="border-b border-cyber-border pb-4">
        <h1 className="text-xl font-bold text-slate-100 flex items-center">
          <Settings className="w-6 h-6 text-cyan-400 mr-2" /> SOC System Settings & Configurations
        </h1>
        <p className="text-xs font-mono text-slate-400 mt-1">
          Manage operator profile, API connection parameters, rule thresholds, and access permissions.
        </p>
      </div>

      {/* User Profile Card */}
      <div className="p-6 bg-cyber-card border border-cyber-border rounded-2xl space-y-4 font-mono text-xs">
        <h3 className="text-sm font-bold text-cyan-400 uppercase flex items-center">
          <User className="w-4 h-4 mr-2" /> Active Operator Profile
        </h3>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 bg-slate-900/90 p-4 rounded-xl border border-slate-800">
          <div>
            <div className="text-slate-400">Full Name:</div>
            <div className="text-slate-100 font-bold mt-0.5">{user?.name || 'Industrial Admin'}</div>
          </div>
          <div>
            <div className="text-slate-400">Email Address:</div>
            <div className="text-cyan-400 font-bold mt-0.5">{user?.email || 'admin@industrialsec.com'}</div>
          </div>
          <div>
            <div className="text-slate-400">Security Role:</div>
            <div className="text-emerald-400 font-bold mt-0.5">{user?.role || 'Admin'}</div>
          </div>
        </div>
      </div>

      {/* Threat Detection Engine Thresholds */}
      <div className="p-6 bg-cyber-card border border-cyber-border rounded-2xl space-y-4 font-mono text-xs">
        <h3 className="text-sm font-bold text-cyan-400 uppercase flex items-center">
          <Shield className="w-4 h-4 mr-2" /> Threat Engine Rules & Thresholds
        </h3>
        <div className="space-y-3">
          <div className="flex items-center justify-between p-3 bg-slate-900 rounded-xl border border-slate-800">
            <div>
              <div className="text-slate-200 font-bold">Brute Force Sensitivity Threshold</div>
              <div className="text-slate-500 text-[11px]">Number of failed auth attempts within 5 minutes trigger</div>
            </div>
            <input
              type="number"
              defaultValue={5}
              className="w-20 px-3 py-1.5 bg-slate-950 border border-slate-700 text-slate-100 rounded-lg font-bold focus:outline-none"
            />
          </div>

          <div className="flex items-center justify-between p-3 bg-slate-900 rounded-xl border border-slate-800">
            <div>
              <div className="text-slate-200 font-bold">Port Scan Threshold</div>
              <div className="text-slate-500 text-[11px]">Consecutive unique port connections from single source IP</div>
            </div>
            <input
              type="number"
              defaultValue={10}
              className="w-20 px-3 py-1.5 bg-slate-950 border border-slate-700 text-slate-100 rounded-lg font-bold focus:outline-none"
            />
          </div>

          <div className="flex items-center justify-between p-3 bg-slate-900 rounded-xl border border-slate-800">
            <div>
              <div className="text-slate-200 font-bold">Modbus Register Write Intercept</div>
              <div className="text-slate-500 text-[11px]">Flag all holding register 40001+ write operations as CRITICAL</div>
            </div>
            <input type="checkbox" defaultChecked className="rounded border-slate-700 bg-slate-950 text-cyan-500" />
          </div>
        </div>
      </div>

      {/* Backend API Settings */}
      <div className="p-6 bg-cyber-card border border-cyber-border rounded-2xl space-y-4 font-mono text-xs">
        <h3 className="text-sm font-bold text-cyan-400 uppercase flex items-center">
          <Server className="w-4 h-4 mr-2" /> REST API & Database Endpoint
        </h3>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div>
            <label className="block text-slate-400 mb-1">Express API Base URL</label>
            <input
              type="text"
              defaultValue="http://localhost:5000/api"
              className="w-full px-3 py-2 bg-slate-900 border border-slate-800 rounded-xl text-slate-200 focus:outline-none"
            />
          </div>
          <div>
            <label className="block text-slate-400 mb-1">WebSocket Live Feed URI</label>
            <input
              type="text"
              defaultValue="ws://localhost:5000/ws/live-events"
              className="w-full px-3 py-2 bg-slate-900 border border-slate-800 rounded-xl text-slate-200 focus:outline-none"
            />
          </div>
        </div>
      </div>
    </div>
  );
};
