import React, { useState } from 'react';
import { Search, X, ShieldAlert, Cpu, FileText } from 'lucide-react';
import { useSecurity } from '../../context/SecurityContext';
import { SeverityBadge } from './SeverityBadge';

export const GlobalSearchModal: React.FC = () => {
  const { isSearchOpen, setIsSearchOpen, threats, incidents, assets, ipIntel, setSelectedThreat } = useSecurity();
  const [query, setQuery] = useState('');

  if (!isSearchOpen) return null;

  const q = query.toLowerCase().trim();

  const matchedThreats = q ? threats.filter(t => 
    t.threatId.toLowerCase().includes(q) ||
    t.sourceIP.includes(q) ||
    t.device.toLowerCase().includes(q) ||
    t.type.toLowerCase().includes(q) ||
    t.rawLog.toLowerCase().includes(q)
  ) : [];

  const matchedIncidents = q ? incidents.filter(i =>
    i.incidentId.toLowerCase().includes(q) ||
    i.title.toLowerCase().includes(q) ||
    (i.source && i.source.includes(q)) ||
    (i.target && i.target.toLowerCase().includes(q))
  ) : [];

  const matchedAssets = q ? assets.filter(a =>
    a.assetId.toLowerCase().includes(q) ||
    a.name.toLowerCase().includes(q) ||
    a.ipAddress.includes(q) ||
    a.type.toLowerCase().includes(q)
  ) : [];

  const matchedIps = q ? ipIntel.filter(i =>
    i.ip.includes(q) ||
    i.status.toLowerCase().includes(q)
  ) : [];

  return (
    <div className="fixed inset-0 z-50 flex items-start justify-center pt-20 bg-black/80 backdrop-blur-sm">
      <div className="w-full max-w-3xl bg-cyber-card border border-cyber-border rounded-xl shadow-2xl overflow-hidden">
        {/* Search Input Bar */}
        <div className="flex items-center px-4 py-3.5 border-b border-cyber-border bg-slate-900/90">
          <Search className="w-5 h-5 text-cyan-400 mr-3" />
          <input
            type="text"
            autoFocus
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Global Search by IP Address, Threat ID, Device, Attack Type, or Incident ID..."
            className="flex-1 bg-transparent text-slate-100 placeholder-slate-500 focus:outline-none font-mono text-sm"
          />
          <button onClick={() => setIsSearchOpen(false)} className="text-slate-400 hover:text-slate-200 p-1">
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Results Container */}
        <div className="max-h-[60vh] overflow-y-auto p-4 space-y-4">
          {!q && (
            <div className="text-center py-10 text-slate-500 font-mono text-xs">
              Type an IP (e.g., 192.168.1.105), Threat ID (e.g., THR-BRUTE-01), Device (e.g., PLC-04), or Incident ID to search.
            </div>
          )}

          {q && matchedThreats.length === 0 && matchedIncidents.length === 0 && matchedAssets.length === 0 && matchedIps.length === 0 && (
            <div className="text-center py-8 text-slate-400">
              No cybersecurity records found matching "<span className="text-cyan-400 font-mono">{query}</span>"
            </div>
          )}

          {/* Threats Match */}
          {matchedThreats.length > 0 && (
            <div>
              <h4 className="text-xs font-semibold text-cyan-400 uppercase tracking-wider mb-2 flex items-center">
                <ShieldAlert className="w-4 h-4 mr-1.5" /> Threat Detection Records ({matchedThreats.length})
              </h4>
              <div className="space-y-1.5">
                {matchedThreats.slice(0, 5).map(t => (
                  <div
                    key={t.threatId}
                    onClick={() => {
                      setSelectedThreat(t);
                      setIsSearchOpen(false);
                    }}
                    className="p-3 bg-slate-900/80 hover:bg-slate-800/90 rounded-lg border border-slate-800 cursor-pointer flex items-center justify-between transition-colors"
                  >
                    <div>
                      <div className="flex items-center space-x-2 font-mono text-xs text-slate-200">
                        <span className="text-cyan-400 font-bold">{t.threatId}</span>
                        <span>•</span>
                        <span>{t.type}</span>
                        <span>•</span>
                        <span className="text-slate-400">{t.device} ({t.sourceIP})</span>
                      </div>
                      <p className="text-[11px] text-slate-400 line-clamp-1 mt-1 font-mono">{t.rawLog}</p>
                    </div>
                    <SeverityBadge severity={t.severity} size="sm" />
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* Incidents Match */}
          {matchedIncidents.length > 0 && (
            <div>
              <h4 className="text-xs font-semibold text-amber-400 uppercase tracking-wider mb-2 flex items-center">
                <FileText className="w-4 h-4 mr-1.5" /> Security Incidents ({matchedIncidents.length})
              </h4>
              <div className="space-y-1.5">
                {matchedIncidents.map(inc => (
                  <div key={inc.incidentId} className="p-3 bg-slate-900/80 rounded-lg border border-slate-800 flex items-center justify-between">
                    <div>
                      <div className="flex items-center space-x-2 font-mono text-xs">
                        <span className="text-amber-400 font-bold">{inc.incidentId}</span>
                        <span className="text-slate-200">{inc.title}</span>
                      </div>
                      <div className="text-[11px] text-slate-400 mt-1">Status: {inc.status} | Assigned: {inc.assignedTo}</div>
                    </div>
                    <SeverityBadge severity={inc.severity} size="sm" />
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* Assets Match */}
          {matchedAssets.length > 0 && (
            <div>
              <h4 className="text-xs font-semibold text-emerald-400 uppercase tracking-wider mb-2 flex items-center">
                <Cpu className="w-4 h-4 mr-1.5" /> Industrial Assets ({matchedAssets.length})
              </h4>
              <div className="grid grid-cols-2 gap-2">
                {matchedAssets.map(ast => (
                  <div key={ast.assetId} className="p-2.5 bg-slate-900/80 rounded-lg border border-slate-800 text-xs font-mono">
                    <div className="text-slate-200 font-bold">{ast.name}</div>
                    <div className="text-cyan-400 text-[11px]">{ast.ipAddress} ({ast.type})</div>
                    <div className="text-slate-400 text-[10px] mt-1">{ast.location}</div>
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};
