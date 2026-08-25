import React, { useState } from 'react';
import { Globe, Search } from 'lucide-react';
import { useSecurity } from '../context/SecurityContext';
import { RiskBadge } from '../components/common/RiskBadge';

export const IpIntelligencePage: React.FC = () => {
  const { ipIntel, blockIp, unblockIp, whitelistIp } = useSecurity();
  const [searchTerm, setSearchTerm] = useState('');

  const filtered = ipIntel.filter(item =>
    item.ip.includes(searchTerm) || item.status.toLowerCase().includes(searchTerm.toLowerCase())
  );

  return (
    <div className="space-y-6 font-sans">
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 border-b border-cyber-border pb-4">
        <div>
          <h1 className="text-xl font-bold text-slate-100 flex items-center">
            <Globe className="w-6 h-6 text-cyan-400 mr-2" /> IP Threat Intelligence & Access Controls
          </h1>
          <p className="text-xs font-mono text-slate-400 mt-1">
            Global reputation database tracking malicious source IPs generating industrial attack vectors and port scans.
          </p>
        </div>

        {/* Search */}
        <div className="relative w-full md:w-72">
          <Search className="w-4 h-4 text-slate-500 absolute left-3 top-2.5" />
          <input
            type="text"
            placeholder="Search IP address..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="w-full pl-9 pr-3 py-2 bg-slate-900 border border-slate-800 rounded-xl text-xs font-mono text-slate-200 focus:outline-none focus:border-cyan-500"
          />
        </div>
      </div>

      {/* IP Intelligence Table */}
      <div className="p-6 bg-cyber-card border border-cyber-border rounded-2xl space-y-4">
        <div className="overflow-x-auto">
          <table className="w-full text-left font-mono text-xs">
            <thead className="bg-slate-900 text-slate-400 uppercase border-b border-cyber-border">
              <tr>
                <th className="p-3">Source IP</th>
                <th className="p-3">Event Volume</th>
                <th className="p-3">Threat Vectors</th>
                <th className="p-3">First Seen</th>
                <th className="p-3">Last Active</th>
                <th className="p-3">Reputation Risk</th>
                <th className="p-3">Filter Status</th>
                <th className="p-3 text-right">Firewall Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-800/60">
              {filtered.length === 0 ? (
                <tr>
                  <td colSpan={8} className="p-8 text-center text-slate-500">No IP intelligence records matching query.</td>
                </tr>
              ) : (
                filtered.map((item) => (
                  <tr key={item.ip} className="hover:bg-slate-900/80 transition-colors">
                    <td className="p-3 font-bold text-cyan-400">{item.ip}</td>
                    <td className="p-3 text-slate-200 font-bold">{item.eventCount} Events</td>
                    <td className="p-3 text-slate-300">
                      {(item.threatTypes || []).length > 0
                        ? item.threatTypes.join(', ')
                        : <span className="text-slate-500">None Recorded</span>}
                    </td>
                    <td className="p-3 text-slate-400">{new Date(item.firstSeen).toLocaleTimeString()}</td>
                    <td className="p-3 text-slate-400">{new Date(item.lastSeen).toLocaleTimeString()}</td>
                    <td className="p-3"><RiskBadge score={item.riskScore} /></td>
                    <td className="p-3">
                      {item.status === 'Blocked' && (
                        <span className="px-2.5 py-0.5 rounded text-[11px] bg-rose-950 text-rose-400 border border-rose-800 font-bold">
                          BLOCKED
                        </span>
                      )}
                      {item.status === 'Whitelisted' && (
                        <span className="px-2.5 py-0.5 rounded text-[11px] bg-emerald-950 text-emerald-400 border border-emerald-800 font-bold">
                          WHITELISTED
                        </span>
                      )}
                      {item.status === 'Active' && (
                        <span className="px-2.5 py-0.5 rounded text-[11px] bg-amber-950 text-amber-400 border border-amber-800 font-bold">
                          ACTIVE MONITORED
                        </span>
                      )}
                    </td>
                    <td className="p-3 text-right space-x-2">
                      {item.status !== 'Blocked' ? (
                        <button
                          onClick={() => blockIp(item.ip)}
                          className="px-3 py-1 bg-rose-950 hover:bg-rose-900 border border-rose-800 text-rose-300 rounded-lg text-[11px] font-bold transition-all"
                        >
                          Block IP
                        </button>
                      ) : (
                        <button
                          onClick={() => unblockIp(item.ip)}
                          className="px-3 py-1 bg-slate-900 hover:bg-slate-800 border border-slate-700 text-slate-300 rounded-lg text-[11px] transition-all"
                        >
                          Unblock
                        </button>
                      )}

                      {item.status !== 'Whitelisted' && (
                        <button
                          onClick={() => whitelistIp(item.ip)}
                          className="px-3 py-1 bg-emerald-950 hover:bg-emerald-900 border border-emerald-800 text-emerald-300 rounded-lg text-[11px] font-bold transition-all"
                        >
                          Whitelist
                        </button>
                      )}
                    </td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};
