import React, { useState } from 'react';
import { Cpu, Activity } from 'lucide-react';
import { useSecurity } from '../context/SecurityContext';
import type { AssetStatus } from '../types';

export const AssetsPage: React.FC = () => {
  const { assets } = useSecurity();
  const [filterType, setFilterType] = useState('ALL');

  const filteredAssets = filterType === 'ALL' ? assets : assets.filter(a => a.type === filterType);

  const getStatusBadge = (status: AssetStatus) => {
    switch (status) {
      case 'Online':
        return <span className="px-2.5 py-0.5 rounded font-mono text-[10px] bg-emerald-950 text-emerald-400 border border-emerald-800 font-bold">Online</span>;
      case 'Warning':
        return <span className="px-2.5 py-0.5 rounded font-mono text-[10px] bg-amber-950 text-amber-400 border border-amber-800 font-bold">Warning</span>;
      case 'Compromised':
        return <span className="px-2.5 py-0.5 rounded font-mono text-[10px] bg-rose-950 text-rose-400 border border-rose-800 font-bold animate-pulse">Compromised</span>;
      case 'Offline':
        return <span className="px-2.5 py-0.5 rounded font-mono text-[10px] bg-slate-900 text-slate-400 border border-slate-700 font-bold">Offline</span>;
    }
  };

  const getRiskColor = (risk: string) => {
    switch (risk) {
      case 'Critical': return 'text-rose-400';
      case 'High': return 'text-amber-400';
      case 'Medium': return 'text-yellow-300';
      case 'Low': return 'text-cyan-400';
      default: return 'text-emerald-400';
    }
  };

  return (
    <div className="space-y-6 font-sans">
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 border-b border-cyber-border pb-4">
        <div>
          <h1 className="text-xl font-bold text-slate-100 flex items-center">
            <Cpu className="w-6 h-6 text-cyan-400 mr-2" /> Industrial Asset Inventory & Risk Monitor
          </h1>
          <p className="text-xs font-mono text-slate-400 mt-1">
            Real-time health monitoring and threat exposure tracking for PLCs, SCADA Servers, HMIs, and Industrial Routers.
          </p>
        </div>

        {/* Filter dropdown */}
        <select
          value={filterType}
          onChange={(e) => setFilterType(e.target.value)}
          className="px-4 py-2 bg-slate-900 border border-slate-800 text-slate-200 font-mono text-xs rounded-xl focus:outline-none"
        >
          <option value="ALL">All Asset Types</option>
          <option value="PLC">PLC (Programmable Logic Controller)</option>
          <option value="SCADA Server">SCADA Server</option>
          <option value="HMI">HMI (Human Machine Interface)</option>
          <option value="Industrial Router">Industrial Router</option>
          <option value="IoT Gateway">IoT Gateway</option>
          <option value="Database Server">Database Server</option>
          <option value="Engineering Workstation">Engineering Workstation</option>
        </select>
      </div>

      {/* Asset Risk Level Summary Cards */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4 font-mono">
        <div className="p-4 bg-cyber-card border border-rose-950 bg-rose-950/20 rounded-xl">
          <div className="text-[10px] text-rose-400 uppercase">Compromised Assets</div>
          <div className="text-2xl font-bold text-rose-500 mt-1">{assets.filter(a => a.status === 'Compromised').length}</div>
        </div>
        <div className="p-4 bg-cyber-card border border-amber-950 bg-amber-950/20 rounded-xl">
          <div className="text-[10px] text-amber-400 uppercase">Warning State</div>
          <div className="text-2xl font-bold text-amber-400 mt-1">{assets.filter(a => a.status === 'Warning').length}</div>
        </div>
        <div className="p-4 bg-cyber-card border border-emerald-950 bg-emerald-950/20 rounded-xl">
          <div className="text-[10px] text-emerald-400 uppercase">Online & Healthy</div>
          <div className="text-2xl font-bold text-emerald-400 mt-1">{assets.filter(a => a.status === 'Online').length}</div>
        </div>
        <div className="p-4 bg-cyber-card border border-cyber-border rounded-xl">
          <div className="text-[10px] text-slate-400 uppercase">Total Asset Nodes</div>
          <div className="text-2xl font-bold text-slate-100 mt-1">{assets.length}</div>
        </div>
      </div>

      {/* Industrial Asset Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {filteredAssets.map((asset) => (
          <div
            key={asset.assetId}
            className={`p-5 bg-cyber-card border rounded-2xl flex flex-col justify-between space-y-4 shadow-xl transition-all ${
              asset.status === 'Compromised' ? 'border-rose-800/80 bg-rose-950/10' : 'border-cyber-border hover:border-slate-700'
            }`}
          >
            <div>
              <div className="flex items-center justify-between mb-2">
                <span className="font-mono text-xs font-bold text-cyan-400">{asset.assetId}</span>
                {getStatusBadge(asset.status)}
              </div>

              <h3 className="text-sm font-bold text-slate-100">{asset.name}</h3>
              <div className="text-xs font-mono text-cyan-400 mt-0.5">{asset.type}</div>

              <div className="mt-4 space-y-2 font-mono text-xs bg-slate-900/80 p-3 rounded-xl border border-slate-800/80">
                <div className="flex justify-between border-b border-slate-800/60 pb-1">
                  <span className="text-slate-400">IP Address:</span>
                  <span className="text-slate-200 font-bold">{asset.ipAddress}</span>
                </div>
                <div className="flex justify-between border-b border-slate-800/60 pb-1">
                  <span className="text-slate-400">Location:</span>
                  <span className="text-slate-300 text-[11px] truncate max-w-[150px]">{asset.location}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-slate-400">Risk Exposure:</span>
                  <span className={`font-bold ${getRiskColor(asset.riskLevel)}`}>{asset.riskLevel}</span>
                </div>
              </div>
            </div>

            <div className="pt-2 border-t border-slate-800 flex items-center justify-between text-[11px] font-mono text-slate-500">
              <span className="flex items-center"><Activity className="w-3.5 h-3.5 mr-1 text-cyan-400" /> Telemetry Active</span>
              <span>{new Date(asset.lastActivity).toLocaleTimeString()}</span>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};
