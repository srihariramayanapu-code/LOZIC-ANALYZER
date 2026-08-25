import React, { useState } from 'react';
import {
  Upload,
  FileText,
  Trash2,
  Play,
  CheckCircle2,
  Loader2,
  ShieldAlert,
  Search
} from 'lucide-react';
import { useSecurity } from '../context/SecurityContext';
import type { AnalysisSummary } from '../types';
import { SeverityBadge } from '../components/common/SeverityBadge';
import { RiskBadge } from '../components/common/RiskBadge';

export const LogAnalyzerPage: React.FC = () => {
  const { analyzeLogs, setSelectedThreat } = useSecurity();
  const [selectedFile, setSelectedFile] = useState<File | null>(null);
  const [isSample, setIsSample] = useState(false);
  const [rawText, setRawText] = useState('');

  // Analysis Animation Step
  const [analysisStep, setAnalysisStep] = useState<number>(0);
  const [analysisSummary, setAnalysisSummary] = useState<AnalysisSummary | null>(null);
  const [isAnalyzing, setIsAnalyzing] = useState(false);

  // Table Filters
  const [searchTerm, setSearchTerm] = useState('');
  const [severityFilter, setSeverityFilter] = useState('ALL');
  const [attackFilter, setAttackFilter] = useState('ALL');

  const steps = [
    'Uploading Log Dataset',
    'Parsing Syntax & Protocol Frames',
    'Detecting Attack Patterns & Rules',
    'Calculating Asset Risk Scores',
    'Analysis Complete'
  ];

  const handleFileDrop = (e: React.DragEvent) => {
    e.preventDefault();
    if (e.dataTransfer.files && e.dataTransfer.files[0]) {
      setSelectedFile(e.dataTransfer.files[0]);
      setIsSample(false);
      setAnalysisSummary(null);
    }
  };

  const handleFileSelect = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files[0]) {
      setSelectedFile(e.target.files[0]);
      setIsSample(false);
      setAnalysisSummary(null);
    }
  };

  const handleLoadSample = () => {
    setSelectedFile(null);
    setIsSample(true);
    setAnalysisSummary(null);
  };

  const runAnalysis = async () => {
    setIsAnalyzing(true);
    setAnalysisStep(1);

    const stepInterval = setInterval(() => {
      setAnalysisStep(prev => {
        if (prev < 4) return prev + 1;
        clearInterval(stepInterval);
        return 4;
      });
    }, 400);

    try {
      let result: AnalysisSummary;
      if (selectedFile) {
        result = await analyzeLogs(selectedFile);
      } else if (isSample) {
        result = await analyzeLogs(undefined, undefined, true);
      } else if (rawText) {
        result = await analyzeLogs(undefined, rawText);
      } else {
        result = await analyzeLogs(undefined, undefined, true);
      }

      setTimeout(() => {
        setAnalysisSummary(result);
        setIsAnalyzing(false);
      }, 1600);
    } catch (e) {
      setIsAnalyzing(false);
    }
  };

  const handleClear = () => {
    setSelectedFile(null);
    setIsSample(false);
    setRawText('');
    setAnalysisSummary(null);
    setAnalysisStep(0);
  };

  // Filtered threats list
  const filteredThreats = (analysisSummary?.threats || []).filter(t => {
    const matchSearch =
      !searchTerm ||
      t.threatId.toLowerCase().includes(searchTerm.toLowerCase()) ||
      t.sourceIP.includes(searchTerm) ||
      t.device.toLowerCase().includes(searchTerm.toLowerCase()) ||
      t.type.toLowerCase().includes(searchTerm.toLowerCase());

    const matchSev = severityFilter === 'ALL' || t.severity === severityFilter;
    const matchType = attackFilter === 'ALL' || t.type === attackFilter;

    return matchSearch && matchSev && matchType;
  });

  return (
    <div className="space-y-6 font-sans">
      {/* Page Header */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 border-b border-cyber-border pb-4">
        <div>
          <h1 className="text-xl font-bold text-slate-100 flex items-center">
            <FileText className="w-6 h-6 text-cyan-400 mr-2" /> Industrial Log Analyzer & Parser Engine
          </h1>
          <p className="text-xs font-mono text-slate-400 mt-1">
            Ingest `.log`, `.txt`, `.csv`, `.json` files to parse Modbus, S7Comm, and industrial system telemetry for threat indicators.
          </p>
        </div>
        <button
          onClick={handleLoadSample}
          className="px-4 py-2 bg-slate-900 hover:bg-slate-800 border border-cyan-800 text-cyan-400 font-mono text-xs font-semibold rounded-xl transition-all shadow-md"
        >
          ⚡ Load Sample Industrial Dataset
        </button>
      </div>

      {/* Upload Zone & Analysis Controls */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <div className="lg:col-span-2 space-y-4">
          {/* Drag & Drop File Zone */}
          <div
            onDragOver={(e) => e.preventDefault()}
            onDrop={handleFileDrop}
            className={`p-8 border-2 border-dashed rounded-2xl text-center transition-all ${
              selectedFile || isSample
                ? 'border-cyan-500 bg-cyan-950/20'
                : 'border-cyber-border bg-cyber-card/60 hover:border-cyan-700/60'
            }`}
          >
            <input
              type="file"
              id="file-upload"
              accept=".log,.txt,.csv,.json"
              onChange={handleFileSelect}
              className="hidden"
            />
            <label htmlFor="file-upload" className="cursor-pointer flex flex-col items-center">
              <Upload className="w-12 h-12 text-cyan-400 mb-3 animate-bounce" />
              <span className="text-sm font-semibold text-slate-200">
                {selectedFile ? selectedFile.name : isSample ? 'Loaded Sample Industrial Log Dataset' : 'Drag & Drop Log Files Here'}
              </span>
              <span className="text-xs font-mono text-slate-400 mt-1">
                {selectedFile
                  ? `${(selectedFile.size / 1024).toFixed(1)} KB`
                  : isSample
                  ? 'Sample File • 15 SCADA & PLC Log Entries'
                  : 'Supports .log, .txt, .csv, .json up to 10MB'}
              </span>
            </label>

            {(selectedFile || isSample) && (
              <div className="mt-4 flex items-center justify-center space-x-3">
                <button
                  onClick={runAnalysis}
                  disabled={isAnalyzing}
                  className="px-5 py-2.5 bg-gradient-to-r from-cyan-600 to-cyan-500 hover:from-cyan-500 text-slate-950 font-bold text-xs font-mono rounded-xl shadow-lg flex items-center space-x-2"
                >
                  {isAnalyzing ? <Loader2 className="w-4 h-4 animate-spin" /> : <Play className="w-4 h-4 fill-current" />}
                  <span>{isAnalyzing ? 'Analyzing Rules...' : 'Start Analysis'}</span>
                </button>

                <button
                  onClick={handleClear}
                  className="px-4 py-2.5 bg-slate-900 hover:bg-slate-800 text-slate-400 hover:text-rose-400 font-mono text-xs rounded-xl flex items-center space-x-1"
                >
                  <Trash2 className="w-4 h-4" />
                  <span>Remove</span>
                </button>
              </div>
            )}
          </div>
        </div>

        {/* Stepped Progress Indicator & Controls */}
        <div className="p-5 bg-cyber-card border border-cyber-border rounded-2xl flex flex-col justify-between">
          <div>
            <h3 className="text-xs font-mono font-bold text-cyan-400 uppercase tracking-wider mb-4">
              Analysis Execution Pipeline
            </h3>

            <div className="space-y-3 font-mono text-xs">
              {steps.map((stepName, idx) => {
                const isCurrent = isAnalyzing && analysisStep === idx;
                const isDone = analysisStep > idx || analysisSummary !== null;

                return (
                  <div key={idx} className="flex items-center space-x-3">
                    <div className="flex-shrink-0">
                      {isDone ? (
                        <CheckCircle2 className="w-4 h-4 text-emerald-400" />
                      ) : isCurrent ? (
                        <Loader2 className="w-4 h-4 text-cyan-400 animate-spin" />
                      ) : (
                        <div className="w-4 h-4 rounded-full border border-slate-700 bg-slate-900 text-[10px] flex items-center justify-center text-slate-500">
                          {idx + 1}
                        </div>
                      )}
                    </div>
                    <span className={isDone ? 'text-slate-200 font-semibold' : isCurrent ? 'text-cyan-400 font-bold' : 'text-slate-500'}>
                      {stepName}
                    </span>
                  </div>
                );
              })}
            </div>
          </div>

          {analysisSummary && (
            <div className="mt-6 pt-4 border-t border-slate-800 font-mono text-xs space-y-1">
              <div className="text-slate-400">Processing Time: <span className="text-cyan-400">{analysisSummary.processingTimeMs} ms</span></div>
              <div className="text-slate-400">Analysis Status: <span className="text-emerald-400 font-bold">Completed Successfully</span></div>
            </div>
          )}
        </div>
      </div>

      {/* Analysis Metrics Output Cards */}
      {analysisSummary && (
        <div className="grid grid-cols-2 md:grid-cols-6 gap-4">
          <div className="p-4 bg-cyber-card border border-cyber-border rounded-xl">
            <div className="text-[10px] font-mono text-slate-400 uppercase">Total Events</div>
            <div className="text-2xl font-mono font-bold text-slate-100 mt-1">{analysisSummary.totalEvents}</div>
          </div>
          <div className="p-4 bg-cyber-card border border-emerald-950 bg-emerald-950/20 rounded-xl">
            <div className="text-[10px] font-mono text-emerald-400 uppercase">Normal Events</div>
            <div className="text-2xl font-mono font-bold text-emerald-400 mt-1">{analysisSummary.normalEvents}</div>
          </div>
          <div className="p-4 bg-cyber-card border border-yellow-950 bg-yellow-950/20 rounded-xl">
            <div className="text-[10px] font-mono text-yellow-300 uppercase">Suspicious Events</div>
            <div className="text-2xl font-mono font-bold text-yellow-300 mt-1">{analysisSummary.suspiciousEvents}</div>
          </div>
          <div className="p-4 bg-cyber-card border border-rose-950 bg-rose-950/20 rounded-xl">
            <div className="text-[10px] font-mono text-rose-400 uppercase">Threats Detected</div>
            <div className="text-2xl font-mono font-bold text-rose-400 mt-1">{analysisSummary.threatsDetected}</div>
          </div>
          <div className="p-4 bg-cyber-card border border-cyber-border rounded-xl">
            <div className="text-[10px] font-mono text-slate-400 uppercase">Processing Time</div>
            <div className="text-2xl font-mono font-bold text-cyan-400 mt-1">{analysisSummary.processingTimeMs} ms</div>
          </div>
          <div className="p-4 bg-cyber-card border border-rose-900 rounded-xl bg-slate-900">
            <div className="text-[10px] font-mono text-slate-400 uppercase">Risk Score</div>
            <div className="text-2xl font-mono font-bold text-rose-500 mt-1">{analysisSummary.riskScore}/100</div>
          </div>
        </div>
      )}

      {/* Threat Detection Results Table */}
      {analysisSummary && (
        <div className="p-6 bg-cyber-card border border-cyber-border rounded-2xl space-y-4">
          <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
            <h3 className="text-xs font-mono font-bold text-cyan-400 uppercase tracking-wider flex items-center">
              <ShieldAlert className="w-4 h-4 mr-1.5" /> Parsed Threat Detection Results ({filteredThreats.length})
            </h3>

            {/* Filter Bar */}
            <div className="flex flex-wrap items-center gap-3">
              <div className="relative">
                <Search className="w-3.5 h-3.5 text-slate-500 absolute left-3 top-2.5" />
                <input
                  type="text"
                  placeholder="Filter by IP, device..."
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                  className="pl-8 pr-3 py-1.5 bg-slate-900 border border-slate-800 rounded-lg text-xs font-mono text-slate-200 focus:outline-none focus:border-cyan-500"
                />
              </div>

              <select
                value={severityFilter}
                onChange={(e) => setSeverityFilter(e.target.value)}
                className="px-3 py-1.5 bg-slate-900 border border-slate-800 rounded-lg text-xs font-mono text-slate-200 focus:outline-none"
              >
                <option value="ALL">All Severities</option>
                <option value="CRITICAL">Critical</option>
                <option value="HIGH">High</option>
                <option value="MEDIUM">Medium</option>
                <option value="LOW">Low</option>
              </select>

              <select
                value={attackFilter}
                onChange={(e) => setAttackFilter(e.target.value)}
                className="px-3 py-1.5 bg-slate-900 border border-slate-800 rounded-lg text-xs font-mono text-slate-200 focus:outline-none"
              >
                <option value="ALL">All Attack Vectors</option>
                <option value="Brute Force Attack">Brute Force</option>
                <option value="Port Scanning">Port Scan</option>
                <option value="PLC / SCADA Anomaly">PLC / SCADA Anomaly</option>
                <option value="SQL Injection">SQL Injection</option>
                <option value="Command Injection">Command Injection</option>
              </select>
            </div>
          </div>

          <div className="overflow-x-auto">
            <table className="w-full text-left font-mono text-xs">
              <thead className="bg-slate-900 text-slate-400 uppercase border-b border-cyber-border">
                <tr>
                  <th className="p-3">Time</th>
                  <th className="p-3">Source IP</th>
                  <th className="p-3">Destination</th>
                  <th className="p-3">Device</th>
                  <th className="p-3">Event / Threat</th>
                  <th className="p-3">Severity</th>
                  <th className="p-3">Risk</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-800/60">
                {filteredThreats.length === 0 ? (
                  <tr>
                    <td colSpan={7} className="p-8 text-center text-slate-500 font-mono">
                      No threats matching selected filters
                    </td>
                  </tr>
                ) : (
                  filteredThreats.map((t) => (
                    <tr
                      key={t.threatId}
                      onClick={() => setSelectedThreat(t)}
                      className="hover:bg-slate-900/80 cursor-pointer transition-colors"
                    >
                      <td className="p-3 text-slate-400">{new Date(t.timestamp).toLocaleTimeString()}</td>
                      <td className="p-3 text-cyan-400 font-bold">{t.sourceIP}</td>
                      <td className="p-3 text-slate-300">{t.destinationIP}:{t.destinationPort || 502}</td>
                      <td className="p-3 text-emerald-400 font-bold">{t.device}</td>
                      <td className="p-3 text-slate-200">{t.type}</td>
                      <td className="p-3"><SeverityBadge severity={t.severity} size="sm" /></td>
                      <td className="p-3"><RiskBadge score={t.riskScore} /></td>
                    </tr>
                  ))
                )}
              </tbody>
            </table>
          </div>
        </div>
      )}
    </div>
  );
};
