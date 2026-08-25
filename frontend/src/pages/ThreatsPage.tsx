import React, { useState } from 'react';
import { ShieldAlert, Search, Filter, RefreshCw, Eye } from 'lucide-react';
import { useSecurity } from '../context/SecurityContext';
import { SeverityBadge } from '../components/common/SeverityBadge';
import { RiskBadge } from '../components/common/RiskBadge';

export const ThreatsPage: React.FC = () => {
  const { threats, setSelectedThreat, refreshAll, loading } = useSecurity();

  const [search, setSearch] = useState('');
  const [sevFilter, setSevFilter] = useState('ALL');
  const [typeFilter, setTypeFilter] = useState('ALL');
  const [currentPage, setCurrentPage] = useState(1);
  const itemsPerPage = 8;

  const filteredThreats = threats.filter(t => {
    const matchesSearch =
      !search ||
      t.threatId.toLowerCase().includes(search.toLowerCase()) ||
      t.sourceIP.includes(search) ||
      t.device.toLowerCase().includes(search.toLowerCase()) ||
      t.type.toLowerCase().includes(search.toLowerCase());

    const matchesSev = sevFilter === 'ALL' || t.severity === sevFilter;
    const matchesType = typeFilter === 'ALL' || t.type === typeFilter;

    return matchesSearch && matchesSev && matchesType;
  });

  const totalPages = Math.ceil(filteredThreats.length / itemsPerPage) || 1;
  const paginatedThreats = filteredThreats.slice((currentPage - 1) * itemsPerPage, currentPage * itemsPerPage);

  return (
    <div className="space-y-6 font-sans">
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 border-b border-cyber-border pb-4">
        <div>
          <h1 className="text-xl font-bold text-slate-100 flex items-center">
            <ShieldAlert className="w-6 h-6 text-rose-400 mr-2" /> Threat Detection Intelligence Repository
          </h1>
          <p className="text-xs font-mono text-slate-400 mt-1">
            Real-time audit log of rule-based industrial cyber threat detections across SCADA nodes, PLCs, and network infrastructure.
          </p>
        </div>
        <button
          onClick={refreshAll}
          disabled={loading}
          className="px-4 py-2 bg-slate-900 hover:bg-slate-800 border border-slate-800 text-slate-300 font-mono text-xs rounded-xl flex items-center space-x-2 transition-colors"
        >
          <RefreshCw className={`w-3.5 h-3.5 ${loading ? 'animate-spin' : ''}`} />
          <span>Refresh Threats</span>
        </button>
      </div>

      {/* Filtering Bar */}
      <div className="p-4 bg-cyber-card border border-cyber-border rounded-xl flex flex-wrap items-center justify-between gap-4 font-mono text-xs">
        <div className="relative flex-1 min-w-[240px]">
          <Search className="w-4 h-4 text-slate-500 absolute left-3 top-2.5" />
          <input
            type="text"
            placeholder="Search Threat ID, Source IP, Target Device..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="w-full pl-9 pr-3 py-2 bg-slate-900 border border-slate-800 rounded-lg text-slate-200 focus:outline-none focus:border-cyan-500"
          />
        </div>

        <div className="flex items-center space-x-3">
          <div className="flex items-center space-x-1">
            <Filter className="w-3.5 h-3.5 text-cyan-400" />
            <span className="text-slate-400">Severity:</span>
            <select
              value={sevFilter}
              onChange={(e) => { setSevFilter(e.target.value); setCurrentPage(1); }}
              className="bg-slate-900 border border-slate-800 text-slate-200 py-1.5 px-2.5 rounded-lg focus:outline-none"
            >
              <option value="ALL">All Severities</option>
              <option value="CRITICAL">Critical</option>
              <option value="HIGH">High</option>
              <option value="MEDIUM">Medium</option>
              <option value="LOW">Low</option>
            </select>
          </div>

          <div className="flex items-center space-x-1">
            <span className="text-slate-400">Attack Type:</span>
            <select
              value={typeFilter}
              onChange={(e) => { setTypeFilter(e.target.value); setCurrentPage(1); }}
              className="bg-slate-900 border border-slate-800 text-slate-200 py-1.5 px-2.5 rounded-lg focus:outline-none"
            >
              <option value="ALL">All Attack Types</option>
              <option value="Brute Force Attack">Brute Force</option>
              <option value="Port Scanning">Port Scan</option>
              <option value="PLC / SCADA Anomaly">PLC / SCADA Anomaly</option>
              <option value="SQL Injection">SQL Injection</option>
              <option value="Command Injection">Command Injection</option>
              <option value="Denial of Service">Denial of Service</option>
            </select>
          </div>
        </div>
      </div>

      {/* Threats Data Table */}
      <div className="p-6 bg-cyber-card border border-cyber-border rounded-xl space-y-4">
        <div className="overflow-x-auto">
          <table className="w-full text-left font-mono text-xs">
            <thead className="bg-slate-900 text-slate-400 uppercase border-b border-cyber-border">
              <tr>
                <th className="p-3">Threat ID</th>
                <th className="p-3">Timestamp</th>
                <th className="p-3">Source IP</th>
                <th className="p-3">Destination IP</th>
                <th className="p-3">Device</th>
                <th className="p-3">Attack Vector</th>
                <th className="p-3">Severity</th>
                <th className="p-3">Risk Score</th>
                <th className="p-3 text-right">Action</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-800/60">
              {paginatedThreats.length === 0 ? (
                <tr>
                  <td colSpan={9} className="p-8 text-center text-slate-500 font-mono">
                    No threat detection records matching criteria.
                  </td>
                </tr>
              ) : (
                paginatedThreats.map(t => (
                  <tr
                    key={t.threatId}
                    className="hover:bg-slate-900/80 transition-colors group cursor-pointer"
                    onClick={() => setSelectedThreat(t)}
                  >
                    <td className="p-3 font-bold text-cyan-400">{t.threatId}</td>
                    <td className="p-3 text-slate-400">{new Date(t.timestamp).toLocaleString()}</td>
                    <td className="p-3 text-slate-200">{t.sourceIP}</td>
                    <td className="p-3 text-slate-400">{t.destinationIP}:{t.destinationPort || 502}</td>
                    <td className="p-3 text-emerald-400 font-bold">{t.device}</td>
                    <td className="p-3 text-slate-200">{t.type}</td>
                    <td className="p-3"><SeverityBadge severity={t.severity} size="sm" /></td>
                    <td className="p-3"><RiskBadge score={t.riskScore} /></td>
                    <td className="p-3 text-right">
                      <button
                        onClick={(e) => { e.stopPropagation(); setSelectedThreat(t); }}
                        className="px-2.5 py-1 bg-cyan-950/80 hover:bg-cyan-900 border border-cyan-800 text-cyan-400 rounded-lg flex items-center space-x-1 text-[11px] ml-auto transition-all"
                      >
                        <Eye className="w-3.5 h-3.5" />
                        <span>Inspect</span>
                      </button>
                    </td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>

        {/* Pagination Footer */}
        <div className="flex items-center justify-between pt-4 border-t border-slate-800 font-mono text-xs text-slate-400">
          <div>
            Showing <span className="text-slate-200 font-bold">{(currentPage - 1) * itemsPerPage + 1}</span> to{' '}
            <span className="text-slate-200 font-bold">{Math.min(currentPage * itemsPerPage, filteredThreats.length)}</span> of{' '}
            <span className="text-slate-200 font-bold">{filteredThreats.length}</span> threats
          </div>
          <div className="flex items-center space-x-2">
            <button
              disabled={currentPage === 1}
              onClick={() => setCurrentPage(prev => Math.max(1, prev - 1))}
              className="px-3 py-1 bg-slate-900 border border-slate-800 rounded hover:bg-slate-800 disabled:opacity-40"
            >
              Previous
            </button>
            <span>Page {currentPage} of {totalPages}</span>
            <button
              disabled={currentPage === totalPages}
              onClick={() => setCurrentPage(prev => Math.min(totalPages, prev + 1))}
              className="px-3 py-1 bg-slate-900 border border-slate-800 rounded hover:bg-slate-800 disabled:opacity-40"
            >
              Next
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};
