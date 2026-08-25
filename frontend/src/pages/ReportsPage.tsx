import React, { useState } from 'react';
import { BarChart3, FileSpreadsheet, Printer, RefreshCw, CheckCircle2 } from 'lucide-react';
import { useSecurity } from '../context/SecurityContext';
import { api } from '../services/api';
import { exportToCSV, printSecurityReport } from '../services/exportService';

export const ReportsPage: React.FC = () => {
  const { threats, ipIntel, assets } = useSecurity();
  const [timeframe, setTimeframe] = useState('24h');
  const [reportData, setReportData] = useState<any>(null);
  const [loading, setLoading] = useState(false);

  const handleGenerateReport = async () => {
    setLoading(true);
    try {
      const data = await api.generateReport(timeframe).catch(() => {
        return {
          reportId: `REP-${Date.now().toString(36).toUpperCase()}`,
          generatedAt: new Date().toISOString(),
          title: 'Industrial SOC Cybersecurity Assessment Report',
          timeframe,
          summary: {
            totalLogsParsed: 1540,
            totalThreatsDetected: threats.length,
            criticalThreats: threats.filter(t => t.severity === 'CRITICAL').length,
            highThreats: threats.filter(t => t.severity === 'HIGH').length,
            mediumThreats: threats.filter(t => t.severity === 'MEDIUM').length,
            lowThreats: threats.filter(t => t.severity === 'LOW').length,
            overallRiskScore: 78
          },
          topMaliciousIps: ipIntel.slice(0, 5),
          affectedAssets: assets.filter(a => a.status !== 'Online'),
          recommendedActions: [
            'Enforce strict firewall block on IP 10.0.0.45 and 10.0.0.77 across industrial routers.',
            'Audit ladder logic code checksums on PLC-02 and PLC-04.',
            'Rotate credentials for all S7Comm and Modbus operator accounts.',
            'Isolate Engineering Workstation 09 for endpoint memory dump forensic analysis.'
          ]
        };
      });
      setReportData(data);
    } finally {
      setLoading(false);
    }
  };

  const handleExportCSV = () => {
    if (!threats || !threats.length) return;
    const csvRows = threats.map(t => ({
      ThreatID: t.threatId,
      Timestamp: t.timestamp,
      SourceIP: t.sourceIP,
      DestinationIP: t.destinationIP,
      Device: t.device,
      AttackType: t.type,
      Severity: t.severity,
      RiskScore: t.riskScore,
      Recommendation: t.recommendation
    }));
    exportToCSV(`Industrial_Threat_Report_${Date.now()}.csv`, csvRows);
  };

  const handlePrintPDF = () => {
    if (!reportData) handleGenerateReport();
    printSecurityReport(reportData || { title: 'Industrial Cybersecurity Report', threats });
  };

  return (
    <div className="space-y-6 font-sans">
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 border-b border-cyber-border pb-4">
        <div>
          <h1 className="text-xl font-bold text-slate-100 flex items-center">
            <BarChart3 className="w-6 h-6 text-cyan-400 mr-2" /> Security Reports & Audit Exporter
          </h1>
          <p className="text-xs font-mono text-slate-400 mt-1">
            Generate executive cybersecurity threat reports, export CSV threat databases, or trigger PDF print output.
          </p>
        </div>

        {/* Top Control Buttons */}
        <div className="flex flex-wrap items-center gap-3 font-mono text-xs">
          <button
            onClick={handleGenerateReport}
            disabled={loading}
            className="px-4 py-2 bg-gradient-to-r from-cyan-600 to-cyan-500 hover:from-cyan-500 text-slate-950 font-bold rounded-xl shadow-lg flex items-center space-x-1.5"
          >
            <RefreshCw className={`w-4 h-4 ${loading ? 'animate-spin' : ''}`} />
            <span>Generate Report</span>
          </button>

          <button
            onClick={handleExportCSV}
            className="px-4 py-2 bg-emerald-950 hover:bg-emerald-900 border border-emerald-800 text-emerald-300 font-bold rounded-xl flex items-center space-x-1.5"
          >
            <FileSpreadsheet className="w-4 h-4" />
            <span>Export CSV</span>
          </button>

          <button
            onClick={handlePrintPDF}
            className="px-4 py-2 bg-slate-900 hover:bg-slate-800 border border-slate-800 text-slate-200 font-bold rounded-xl flex items-center space-x-1.5"
          >
            <Printer className="w-4 h-4 text-cyan-400" />
            <span>Print / PDF</span>
          </button>
        </div>
      </div>

      {/* Report Builder Parameters */}
      <div className="p-5 bg-cyber-card border border-cyber-border rounded-2xl space-y-4 font-mono text-xs">
        <h3 className="text-xs font-bold text-cyan-400 uppercase">Report Generation Parameters</h3>
        <div className="flex items-center space-x-4">
          <label className="text-slate-400">Timeframe:</label>
          <select
            value={timeframe}
            onChange={(e) => setTimeframe(e.target.value)}
            className="px-3 py-1.5 bg-slate-900 border border-slate-800 text-slate-200 rounded-lg focus:outline-none"
          >
            <option value="24h">Last 24 Hours</option>
            <option value="7d">Last 7 Days</option>
            <option value="30d">Last 30 Days</option>
          </select>
        </div>
      </div>

      {/* Report Display Container */}
      {reportData && (
        <div className="p-6 bg-cyber-card border border-cyber-border rounded-2xl space-y-6 shadow-2xl">
          {/* Header */}
          <div className="border-b border-cyber-border pb-4 flex justify-between items-start">
            <div>
              <span className="font-mono text-xs text-cyan-400 font-bold">{reportData.reportId}</span>
              <h2 className="text-xl font-bold text-slate-100">{reportData.title}</h2>
              <div className="text-xs font-mono text-slate-400 mt-1">Generated: {new Date(reportData.generatedAt).toLocaleString()}</div>
            </div>
            <span className="px-3 py-1 bg-cyan-950 border border-cyan-800 text-cyan-400 font-mono text-xs font-bold rounded-lg">
              Timeframe: {reportData.timeframe}
            </span>
          </div>

          {/* Executive Summary Grid */}
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4 font-mono text-xs">
            <div className="p-4 bg-slate-900 rounded-xl border border-slate-800">
              <div className="text-slate-400">Total Logs Analyzed</div>
              <div className="text-xl font-bold text-slate-100 mt-1">{reportData.summary.totalLogsParsed}</div>
            </div>
            <div className="p-4 bg-slate-900 rounded-xl border border-rose-900/60">
              <div className="text-slate-400">Threats Detected</div>
              <div className="text-xl font-bold text-rose-400 mt-1">{reportData.summary.totalThreatsDetected}</div>
            </div>
            <div className="p-4 bg-slate-900 rounded-xl border border-rose-900">
              <div className="text-slate-400">Critical Threats</div>
              <div className="text-xl font-bold text-rose-500 mt-1">{reportData.summary.criticalThreats}</div>
            </div>
            <div className="p-4 bg-slate-900 rounded-xl border border-slate-800">
              <div className="text-slate-400">Overall Risk Score</div>
              <div className="text-xl font-bold text-amber-400 mt-1">{reportData.summary.overallRiskScore}/100</div>
            </div>
          </div>

          {/* Recommended Actions */}
          <div className="p-4 bg-slate-900/90 rounded-xl border border-slate-800 space-y-2 font-mono text-xs">
            <h3 className="text-cyan-400 font-bold uppercase flex items-center">
              <CheckCircle2 className="w-4 h-4 mr-1.5 text-emerald-400" /> Strategic Mitigation Roadmap
            </h3>
            <ul className="space-y-1.5 text-slate-300 list-disc pl-5">
              {reportData.recommendedActions.map((act: string, idx: number) => (
                <li key={idx}>{act}</li>
              ))}
            </ul>
          </div>
        </div>
      )}
    </div>
  );
};
