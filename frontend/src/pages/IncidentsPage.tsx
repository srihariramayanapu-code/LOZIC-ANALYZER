import React, { useState } from 'react';
import { FileText, Plus, MessageSquare } from 'lucide-react';
import { useSecurity } from '../context/SecurityContext';
import type { IncidentItem, IncidentStatus } from '../types';
import { SeverityBadge } from '../components/common/SeverityBadge';

export const IncidentsPage: React.FC = () => {
  const { incidents, createIncident, updateIncidentStatus } = useSecurity();

  // Create Incident Modal State
  const [showCreateModal, setShowCreateModal] = useState(false);
  const [newTitle, setNewTitle] = useState('');
  const [newSeverity, setNewSeverity] = useState<'CRITICAL' | 'HIGH' | 'MEDIUM' | 'LOW'>('HIGH');
  const [newAssignee, setNewAssignee] = useState('Security Analyst');
  const [newSource, setNewSource] = useState('192.168.1.105');
  const [newTarget, setNewTarget] = useState('PLC-04');
  const [newNote, setNewNote] = useState('');

  // Selected Incident for Detail View / Note Addition
  const [activeInc, setActiveInc] = useState<IncidentItem | null>(null);
  const [addNoteText, setAddNoteText] = useState('');

  const handleCreateSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newTitle) return;
    createIncident({
      title: newTitle,
      severity: newSeverity,
      assignedTo: newAssignee,
      source: newSource,
      target: newTarget,
      initialNote: newNote
    });
    setShowCreateModal(false);
    setNewTitle('');
    setNewNote('');
  };

  const handleAddNote = (incId: string) => {
    if (!addNoteText) return;
    updateIncidentStatus(incId, activeInc?.status || 'Investigating', addNoteText);
    setAddNoteText('');
  };

  const getStatusColor = (status: IncidentStatus) => {
    switch (status) {
      case 'New': return 'bg-rose-950 text-rose-400 border-rose-800';
      case 'Investigating': return 'bg-amber-950 text-amber-400 border-amber-800';
      case 'Contained': return 'bg-cyan-950 text-cyan-400 border-cyan-800';
      case 'Resolved': return 'bg-emerald-950 text-emerald-400 border-emerald-800';
      case 'False Positive': return 'bg-slate-900 text-slate-400 border-slate-700';
    }
  };

  return (
    <div className="space-y-6 font-sans">
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 border-b border-cyber-border pb-4">
        <div>
          <h1 className="text-xl font-bold text-slate-100 flex items-center">
            <FileText className="w-6 h-6 text-amber-400 mr-2" /> SOC Incident Response Management
          </h1>
          <p className="text-xs font-mono text-slate-400 mt-1">
            Track, assign, investigate, contain, and resolve active industrial cybersecurity incidents.
          </p>
        </div>

        <button
          onClick={() => setShowCreateModal(true)}
          className="px-4 py-2 bg-gradient-to-r from-amber-600 to-amber-500 hover:from-amber-500 text-slate-950 font-bold font-mono text-xs rounded-xl flex items-center space-x-2 shadow-lg transition-all"
        >
          <Plus className="w-4 h-4" />
          <span>Create Incident</span>
        </button>
      </div>

      {/* Incident Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {incidents.map((inc) => (
          <div
            key={inc.incidentId}
            className="p-5 bg-cyber-card border border-cyber-border hover:border-slate-700 rounded-2xl flex flex-col justify-between space-y-4 shadow-xl transition-all"
          >
            <div>
              <div className="flex items-center justify-between mb-2">
                <span className="font-mono text-xs font-bold text-amber-400">{inc.incidentId}</span>
                <span className={`px-2.5 py-0.5 rounded font-mono text-[11px] border font-bold ${getStatusColor(inc.status)}`}>
                  {inc.status}
                </span>
              </div>

              <h3 className="text-sm font-bold text-slate-100 leading-snug">{inc.title}</h3>

              <div className="mt-3 grid grid-cols-2 gap-2 text-[11px] font-mono text-slate-400 bg-slate-900/60 p-2.5 rounded-lg border border-slate-800">
                <div>Source: <span className="text-cyan-400">{inc.source || 'N/A'}</span></div>
                <div>Target: <span className="text-emerald-400">{inc.target || 'N/A'}</span></div>
                <div>Assigned: <span className="text-slate-200">{inc.assignedTo}</span></div>
                <div>Severity: <SeverityBadge severity={inc.severity} size="sm" /></div>
              </div>
            </div>

            <div className="space-y-2 pt-2 border-t border-slate-800">
              <div className="flex items-center justify-between">
                <span className="text-[10px] font-mono text-slate-500">Status Update:</span>
                <select
                  value={inc.status}
                  onChange={(e) => updateIncidentStatus(inc.incidentId, e.target.value as IncidentStatus)}
                  className="bg-slate-900 border border-slate-800 text-slate-200 text-xs font-mono py-1 px-2 rounded focus:outline-none"
                >
                  <option value="New">New</option>
                  <option value="Investigating">Investigating</option>
                  <option value="Contained">Contained</option>
                  <option value="Resolved">Resolved</option>
                  <option value="False Positive">False Positive</option>
                </select>
              </div>

              {/* Notes Preview / Add Note button */}
              <button
                onClick={() => setActiveInc(inc)}
                className="w-full py-2 bg-slate-900 hover:bg-slate-800 border border-slate-800 text-slate-300 font-mono text-xs rounded-xl flex items-center justify-center space-x-1.5 transition-colors"
              >
                <MessageSquare className="w-3.5 h-3.5 text-cyan-400" />
                <span>View Timeline & Notes ({inc.notes?.length || 0})</span>
              </button>
            </div>
          </div>
        ))}
      </div>

      {/* Incident Timeline / Notes Modal */}
      {activeInc && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-sm font-sans">
          <div className="w-full max-w-2xl bg-cyber-card border border-cyber-border rounded-2xl p-6 shadow-2xl space-y-4">
            <div className="flex items-center justify-between border-b border-cyber-border pb-3">
              <div>
                <span className="font-mono text-xs font-bold text-amber-400">{activeInc.incidentId}</span>
                <h3 className="text-base font-bold text-slate-100">{activeInc.title}</h3>
              </div>
              <button onClick={() => setActiveInc(null)} className="text-slate-400 hover:text-slate-100 font-mono text-xs">✕ Close</button>
            </div>

            <div className="space-y-3 max-h-60 overflow-y-auto">
              <h4 className="text-xs font-mono font-bold text-cyan-400 uppercase">Analyst Activity Timeline</h4>
              {(!activeInc.notes || activeInc.notes.length === 0) ? (
                <div className="text-xs font-mono text-slate-500">No analyst notes recorded yet.</div>
              ) : (
                activeInc.notes.map((note, idx) => (
                  <div key={idx} className="p-3 bg-slate-900/90 rounded-xl border border-slate-800 text-xs font-mono">
                    <div className="flex items-center justify-between text-slate-400 text-[10px] mb-1">
                      <span className="text-cyan-400 font-bold">{note.author}</span>
                      <span>{new Date(note.time).toLocaleString()}</span>
                    </div>
                    <p className="text-slate-200">{note.text}</p>
                  </div>
                ))
              )}
            </div>

            {/* Add Note Form */}
            <div className="pt-3 border-t border-slate-800 flex space-x-2">
              <input
                type="text"
                placeholder="Add investigation note or update status context..."
                value={addNoteText}
                onChange={(e) => setAddNoteText(e.target.value)}
                className="flex-1 px-3 py-2 bg-slate-900 border border-slate-800 rounded-xl text-xs font-mono text-slate-200 focus:outline-none focus:border-cyan-500"
              />
              <button
                onClick={() => handleAddNote(activeInc.incidentId)}
                className="px-4 py-2 bg-cyan-600 hover:bg-cyan-500 text-slate-950 font-bold font-mono text-xs rounded-xl"
              >
                Add Note
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Create Incident Modal */}
      {showCreateModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-sm font-sans">
          <div className="w-full max-w-lg bg-cyber-card border border-cyber-border rounded-2xl p-6 shadow-2xl space-y-4">
            <h3 className="text-base font-bold text-slate-100 flex items-center">
              <Plus className="w-5 h-5 text-amber-400 mr-2" /> Log New Security Incident
            </h3>

            <form onSubmit={handleCreateSubmit} className="space-y-3 font-mono text-xs">
              <div>
                <label className="block text-slate-400 mb-1">Incident Title</label>
                <input
                  type="text"
                  required
                  value={newTitle}
                  onChange={(e) => setNewTitle(e.target.value)}
                  placeholder="Unauthorized Modbus Command to PLC-02"
                  className="w-full px-3 py-2 bg-slate-900 border border-slate-800 rounded-xl text-slate-100 focus:outline-none focus:border-cyan-500"
                />
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block text-slate-400 mb-1">Severity</label>
                  <select
                    value={newSeverity}
                    onChange={(e) => setNewSeverity(e.target.value as any)}
                    className="w-full px-3 py-2 bg-slate-900 border border-slate-800 rounded-xl text-slate-100"
                  >
                    <option value="CRITICAL">CRITICAL</option>
                    <option value="HIGH">HIGH</option>
                    <option value="MEDIUM">MEDIUM</option>
                    <option value="LOW">LOW</option>
                  </select>
                </div>
                <div>
                  <label className="block text-slate-400 mb-1">Assigned Analyst</label>
                  <input
                    type="text"
                    value={newAssignee}
                    onChange={(e) => setNewAssignee(e.target.value)}
                    className="w-full px-3 py-2 bg-slate-900 border border-slate-800 rounded-xl text-slate-100"
                  />
                </div>
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block text-slate-400 mb-1">Source IP / Host</label>
                  <input
                    type="text"
                    value={newSource}
                    onChange={(e) => setNewSource(e.target.value)}
                    className="w-full px-3 py-2 bg-slate-900 border border-slate-800 rounded-xl text-slate-100"
                  />
                </div>
                <div>
                  <label className="block text-slate-400 mb-1">Target Device</label>
                  <input
                    type="text"
                    value={newTarget}
                    onChange={(e) => setNewTarget(e.target.value)}
                    className="w-full px-3 py-2 bg-slate-900 border border-slate-800 rounded-xl text-slate-100"
                  />
                </div>
              </div>

              <div>
                <label className="block text-slate-400 mb-1">Initial Note / Context</label>
                <textarea
                  rows={2}
                  value={newNote}
                  onChange={(e) => setNewNote(e.target.value)}
                  placeholder="Observed unauthorized holding register write..."
                  className="w-full px-3 py-2 bg-slate-900 border border-slate-800 rounded-xl text-slate-100 focus:outline-none"
                />
              </div>

              <div className="flex items-center justify-end space-x-2 pt-3 border-t border-slate-800">
                <button
                  type="button"
                  onClick={() => setShowCreateModal(false)}
                  className="px-4 py-2 bg-slate-900 text-slate-400 hover:text-slate-200 rounded-xl"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="px-4 py-2 bg-amber-500 hover:bg-amber-400 text-slate-950 font-bold rounded-xl"
                >
                  Create Incident
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};
