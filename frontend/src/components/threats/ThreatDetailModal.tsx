import React from 'react';
import { X, ShieldAlert, Cpu, Server, Terminal, AlertTriangle, FilePlus } from 'lucide-react';
import { useSecurity } from '../../context/SecurityContext';
import { SeverityBadge } from '../common/SeverityBadge';
import { RiskBadge } from '../common/RiskBadge';

export const ThreatDetailModal: React.FC = () => {
  const { selectedThreat, setSelectedThreat, createIncident } = useSecurity();

  if (!selectedThreat) return null;

  const handleCreateIncident = () => {
    createIncident({
      threatId: selectedThreat.threatId,
      title: `${selectedThreat.type} on ${selectedThreat.device}`,
      severity: selectedThreat.severity === 'SAFE' ? 'LOW' : selectedThreat.severity,
      source: selectedThreat.sourceIP,
      target: selectedThreat.device,
      initialNote: `Auto-generated incident from Threat ID ${selectedThreat.threatId}. Recommended action: ${selectedThreat.recommendation}`
    });
    setSelectedThreat(null);
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-sm">
      <div className="w-full max-w-3xl bg-cyber-card border border-cyber-border rounded-xl shadow-2xl overflow-hidden font-sans">
        {/* Header */}
        <div className="flex items-center justify-between px-6 py-4 bg-slate-900 border-b border-cyber-border">
          <div className="flex items-center space-x-3">
            <div className="p-2 rounded-lg bg-rose-950/80 border border-rose-800/80 text-rose-400">
              <ShieldAlert className="w-5 h-5" />
            </div>
            <div>
              <div className="flex items-center space-x-2 font-mono text-xs">
                <span className="text-cyan-400 font-bold">{selectedThreat.threatId}</span>
                <span className="text-slate-500">•</span>
                <span className="text-slate-400">{new Date(selectedThreat.timestamp).toLocaleString()}</span>
              </div>
              <h3 className="text-lg font-bold text-slate-100 mt-0.5">{selectedThreat.type}</h3>
            </div>
          </div>
          <button
            onClick={() => setSelectedThreat(null)}
            className="p-1.5 rounded-lg text-slate-400 hover:text-slate-100 hover:bg-slate-800 transition-colors"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Modal Body */}
        <div className="p-6 space-y-6 max-h-[75vh] overflow-y-auto">
          {/* Top Banner Stats */}
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 p-4 bg-slate-900/90 rounded-xl border border-slate-800">
            <div>
              <div className="text-[11px] text-slate-400 uppercase font-mono">Severity Level</div>
              <div className="mt-1"><SeverityBadge severity={selectedThreat.severity} size="md" /></div>
            </div>
            <div>
              <div className="text-[11px] text-slate-400 uppercase font-mono">Risk Score</div>
              <div className="mt-1"><RiskBadge score={selectedThreat.riskScore} /></div>
            </div>
            <div>
              <div className="text-[11px] text-slate-400 uppercase font-mono">Occurrences</div>
              <div className="mt-1 font-mono text-base font-bold text-slate-200">{selectedThreat.occurrences} Events</div>
            </div>
            <div>
              <div className="text-[11px] text-slate-400 uppercase font-mono">Status</div>
              <div className="mt-1 font-mono text-xs font-semibold text-cyan-400">{selectedThreat.status}</div>
            </div>
          </div>

          {/* Technical Diagnostics Grid */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div className="p-4 bg-slate-900/60 rounded-xl border border-slate-800/80 space-y-2 text-xs font-mono">
              <h4 className="text-slate-400 uppercase font-sans font-semibold text-[11px] flex items-center">
                <Server className="w-4 h-4 text-cyan-400 mr-1.5" /> Source Connection
              </h4>
              <div className="flex justify-between border-b border-slate-800/60 pb-1">
                <span className="text-slate-400">Source IP:</span>
                <span className="text-cyan-400 font-bold">{selectedThreat.sourceIP}</span>
              </div>
              <div className="flex justify-between border-b border-slate-800/60 pb-1">
                <span className="text-slate-400">Source Port:</span>
                <span className="text-slate-200">{selectedThreat.sourcePort || 51234}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-slate-400">Protocol:</span>
                <span className="text-amber-400 font-semibold">{selectedThreat.protocol}</span>
              </div>
            </div>

            <div className="p-4 bg-slate-900/60 rounded-xl border border-slate-800/80 space-y-2 text-xs font-mono">
              <h4 className="text-slate-400 uppercase font-sans font-semibold text-[11px] flex items-center">
                <Cpu className="w-4 h-4 text-emerald-400 mr-1.5" /> Target Industrial Node
              </h4>
              <div className="flex justify-between border-b border-slate-800/60 pb-1">
                <span className="text-slate-400">Target Device:</span>
                <span className="text-emerald-400 font-bold">{selectedThreat.device}</span>
              </div>
              <div className="flex justify-between border-b border-slate-800/60 pb-1">
                <span className="text-slate-400">Destination IP:</span>
                <span className="text-slate-200">{selectedThreat.destinationIP}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-slate-400">Destination Port:</span>
                <span className="text-slate-200">{selectedThreat.destinationPort || 502}</span>
              </div>
            </div>
          </div>

          {/* Detection Rule */}
          <div className="p-4 bg-slate-900/60 rounded-xl border border-slate-800">
            <div className="text-[11px] text-slate-400 font-mono uppercase mb-1">Triggered Threat Rule</div>
            <div className="text-xs font-mono text-amber-300 font-semibold">{selectedThreat.detectionRule}</div>
          </div>

          {/* Raw Log Line */}
          <div className="p-4 bg-slate-950 rounded-xl border border-slate-800 font-mono text-xs">
            <div className="flex items-center justify-between text-[11px] text-slate-500 mb-2">
              <span className="flex items-center"><Terminal className="w-3.5 h-3.5 mr-1" /> Raw Log Evidence</span>
            </div>
            <pre className="text-slate-300 overflow-x-auto whitespace-pre-wrap leading-relaxed">{selectedThreat.rawLog}</pre>
          </div>

          {/* Recommended Action Box */}
          <div className="p-4 bg-cyan-950/40 border border-cyan-800/80 rounded-xl">
            <div className="flex items-center text-cyan-400 font-semibold text-xs uppercase mb-2">
              <AlertTriangle className="w-4 h-4 mr-1.5 text-amber-400" /> Automated Mitigation Recommendation
            </div>
            <blockquote className="text-xs text-cyan-100 font-mono leading-relaxed bg-cyan-950/60 p-3 rounded-lg border border-cyan-900">
              "{selectedThreat.recommendation}"
            </blockquote>
          </div>
        </div>

        {/* Footer Actions */}
        <div className="flex items-center justify-between px-6 py-4 bg-slate-900 border-t border-cyber-border">
          <button
            onClick={() => setSelectedThreat(null)}
            className="px-4 py-2 text-xs font-mono text-slate-400 hover:text-slate-200 hover:bg-slate-800 rounded-lg transition-colors"
          >
            Close Panel
          </button>

          <button
            onClick={handleCreateIncident}
            className="flex items-center space-x-2 px-4 py-2 bg-gradient-to-r from-cyan-600 to-cyan-500 hover:from-cyan-500 hover:to-cyan-400 text-slate-950 font-bold text-xs rounded-lg shadow-lg shadow-cyan-950 transition-all"
          >
            <FilePlus className="w-4 h-4" />
            <span>Create Security Incident</span>
          </button>
        </div>
      </div>
    </div>
  );
};
