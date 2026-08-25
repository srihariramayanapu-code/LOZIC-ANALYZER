import React from 'react';
import {
  ShieldAlert,
  Activity,
  Cpu,
  Globe,
  TrendingUp,
  Layers
} from 'lucide-react';
import {
  AreaChart,
  Area,
  BarChart,
  Bar,
  PieChart,
  Pie,
  Cell,
  XAxis,
  YAxis,
  Tooltip,
  ResponsiveContainer,
  CartesianGrid,
  Legend
} from 'recharts';
import { useSecurity } from '../context/SecurityContext';
import { SeverityBadge } from '../components/common/SeverityBadge';
import { RiskBadge } from '../components/common/RiskBadge';

export const DashboardPage: React.FC = () => {
  const { stats, chartsData, threats, setSelectedThreat } = useSecurity();

  const totalLogs = stats?.totalLogs || 1540;
  const totalThreats = stats?.totalThreats || threats.length || 6;
  const criticalCount = stats?.criticalThreats || 3;
  const highCount = stats?.highThreats || 5;
  const mediumCount = stats?.mediumThreats || 4;
  const lowCount = stats?.lowThreats || 2;
  const blockedIps = stats?.blockedIps || 3;
  const activeIncidents = stats?.activeIncidents || 3;
  const systemHealth = stats?.systemHealth || 82;
  const riskScore = stats?.overallRiskScore || 78;

  // Chart datasets fallback
  const threatsOverTime = chartsData?.threatsOverTime || [
    { time: '14:00', threats: 2 },
    { time: '14:10', threats: 5 },
    { time: '14:20', threats: 12 },
    { time: '14:30', threats: 8 },
    { time: '14:40', threats: 14 },
    { time: '14:50', threats: 6 }
  ];

  const severityData = chartsData?.severityDistribution || [
    { name: 'Critical', value: criticalCount, color: '#dc2626' },
    { name: 'High', value: highCount, color: '#f97316' },
    { name: 'Medium', value: mediumCount, color: '#eab308' },
    { name: 'Low', value: lowCount, color: '#3b82f6' }
  ];

  const attackTypeData = chartsData?.attackTypeDistribution || [
    { type: 'Brute Force', count: 8 },
    { type: 'Port Scan', count: 12 },
    { type: 'SCADA Anomaly', count: 6 },
    { type: 'SQL Injection', count: 4 },
    { type: 'Cmd Injection', count: 3 }
  ];

  const deviceData = chartsData?.logsByDevice || [
    { device: 'PLC-01', count: 240 },
    { device: 'PLC-02', count: 180 },
    { device: 'PLC-04', count: 320 },
    { device: 'SCADA-01', count: 410 },
    { device: 'HMI-02', count: 150 },
    { device: 'ROUTER-01', count: 240 }
  ];

  const topIps = chartsData?.topSuspiciousIps || [
    { ip: '192.168.1.105', events: 34, risk: 88 },
    { ip: '10.0.0.45', events: 48, risk: 92 },
    { ip: '10.0.0.77', events: 12, risk: 96 },
    { ip: '172.16.0.12', events: 5, risk: 82 },
    { ip: '192.168.1.210', events: 8, risk: 98 }
  ];

  return (
    <div className="space-y-6 font-sans">
      {/* Overall Industrial Security Status Banner */}
      <div className="p-6 bg-gradient-to-r from-slate-900 via-rose-950/60 to-slate-900 border border-rose-900/80 rounded-2xl shadow-2xl relative overflow-hidden">
        <div className="absolute right-0 top-0 w-96 h-full bg-rose-500/5 blur-3xl pointer-events-none" />
        <div className="flex flex-col lg:flex-row items-start lg:items-center justify-between gap-6 relative z-10">
          <div>
            <div className="flex items-center space-x-2 text-xs font-mono tracking-widest text-rose-400 uppercase font-bold mb-1">
              <ShieldAlert className="w-4 h-4 animate-pulse" />
              <span>Industrial Security Status</span>
            </div>
            <div className="flex items-baseline space-x-3">
              <h2 className="text-3xl font-black text-rose-500 tracking-tight">HIGH RISK ENVIRONMENT</h2>
              <span className="px-3 py-1 bg-rose-950 border border-rose-800 text-rose-300 font-mono text-sm rounded-lg font-bold">
                Risk Score: {riskScore}/100
              </span>
            </div>
            <p className="text-xs font-mono text-slate-400 mt-2 flex items-center">
              <TrendingUp className="w-4 h-4 text-rose-400 mr-1.5" />
              <span>↑ Threat activity increased 18% compared with previous period</span>
            </p>
          </div>

          <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 w-full lg:w-auto">
            <div className="p-3 bg-slate-950/80 border border-rose-900/60 rounded-xl text-center">
              <div className="text-[10px] font-mono text-slate-400 uppercase">Active Threats</div>
              <div className="text-xl font-mono font-bold text-rose-400">{totalThreats}</div>
            </div>
            <div className="p-3 bg-slate-950/80 border border-rose-900/60 rounded-xl text-center">
              <div className="text-[10px] font-mono text-slate-400 uppercase">Critical</div>
              <div className="text-xl font-mono font-bold text-rose-500">{criticalCount}</div>
            </div>
            <div className="p-3 bg-slate-950/80 border border-amber-900/60 rounded-xl text-center">
              <div className="text-[10px] font-mono text-slate-400 uppercase">High Severity</div>
              <div className="text-xl font-mono font-bold text-amber-400">{highCount}</div>
            </div>
            <div className="p-3 bg-slate-950/80 border border-yellow-900/60 rounded-xl text-center">
              <div className="text-[10px] font-mono text-slate-400 uppercase">Medium</div>
              <div className="text-xl font-mono font-bold text-yellow-300">{mediumCount}</div>
            </div>
          </div>
        </div>
      </div>

      {/* Top 8 KPI Metric Cards */}
      <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-8 gap-3">
        <div className="p-3.5 bg-cyber-card border border-cyber-border rounded-xl">
          <div className="text-[10px] font-mono text-slate-400 uppercase truncate">Logs Analyzed</div>
          <div className="text-lg font-mono font-bold text-slate-100 mt-1">{totalLogs.toLocaleString()}</div>
        </div>
        <div className="p-3.5 bg-cyber-card border border-cyber-border rounded-xl">
          <div className="text-[10px] font-mono text-slate-400 uppercase truncate">Threats</div>
          <div className="text-lg font-mono font-bold text-rose-400 mt-1">{totalThreats}</div>
        </div>
        <div className="p-3.5 bg-cyber-card border border-rose-950 rounded-xl bg-rose-950/20">
          <div className="text-[10px] font-mono text-rose-300 uppercase truncate">Critical</div>
          <div className="text-lg font-mono font-bold text-rose-500 mt-1">{criticalCount}</div>
        </div>
        <div className="p-3.5 bg-cyber-card border border-amber-950 rounded-xl bg-amber-950/20">
          <div className="text-[10px] font-mono text-amber-300 uppercase truncate">High Severity</div>
          <div className="text-lg font-mono font-bold text-amber-400 mt-1">{highCount}</div>
        </div>
        <div className="p-3.5 bg-cyber-card border border-cyber-border rounded-xl">
          <div className="text-[10px] font-mono text-slate-400 uppercase truncate">Medium</div>
          <div className="text-lg font-mono font-bold text-yellow-300 mt-1">{mediumCount}</div>
        </div>
        <div className="p-3.5 bg-cyber-card border border-cyber-border rounded-xl">
          <div className="text-[10px] font-mono text-slate-400 uppercase truncate">Blocked IPs</div>
          <div className="text-lg font-mono font-bold text-cyan-400 mt-1">{blockedIps}</div>
        </div>
        <div className="p-3.5 bg-cyber-card border border-cyber-border rounded-xl">
          <div className="text-[10px] font-mono text-slate-400 uppercase truncate">Incidents</div>
          <div className="text-lg font-mono font-bold text-amber-400 mt-1">{activeIncidents}</div>
        </div>
        <div className="p-3.5 bg-cyber-card border border-emerald-950 rounded-xl bg-emerald-950/20">
          <div className="text-[10px] font-mono text-emerald-400 uppercase truncate">System Health</div>
          <div className="text-lg font-mono font-bold text-emerald-400 mt-1">{systemHealth}%</div>
        </div>
      </div>

      {/* 6 Recharts Charts Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Chart 1: Threats Over Time */}
        <div className="lg:col-span-2 p-5 bg-cyber-card border border-cyber-border rounded-xl space-y-3">
          <div className="flex items-center justify-between">
            <h3 className="text-xs font-mono font-bold text-cyan-400 uppercase tracking-wider flex items-center">
              <Activity className="w-4 h-4 mr-1.5" /> Threat Telemetry Over Time
            </h3>
            <span className="text-[10px] font-mono text-slate-500">Live Window (Hourly)</span>
          </div>
          <div className="h-64">
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart data={threatsOverTime}>
                <defs>
                  <linearGradient id="threatGrad" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#06b6d4" stopOpacity={0.8}/>
                    <stop offset="95%" stopColor="#06b6d4" stopOpacity={0}/>
                  </linearGradient>
                </defs>
                <CartesianGrid strokeDasharray="3 3" stroke="#1e293b" />
                <XAxis dataKey="time" stroke="#64748b" fontSize={11} />
                <YAxis stroke="#64748b" fontSize={11} />
                <Tooltip contentStyle={{ backgroundColor: '#0f172a', borderColor: '#1e293b', borderRadius: '8px', fontSize: '12px' }} />
                <Area type="monotone" dataKey="threats" stroke="#06b6d4" strokeWidth={2} fillOpacity={1} fill="url(#threatGrad)" />
              </AreaChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* Chart 2: Threat Severity Distribution */}
        <div className="p-5 bg-cyber-card border border-cyber-border rounded-xl space-y-3">
          <h3 className="text-xs font-mono font-bold text-cyan-400 uppercase tracking-wider flex items-center">
            <ShieldAlert className="w-4 h-4 mr-1.5" /> Threat Severity Breakdown
          </h3>
          <div className="h-64">
            <ResponsiveContainer width="100%" height="100%">
              <PieChart>
                <Pie data={severityData} cx="50%" cy="50%" innerRadius={55} outerRadius={80} paddingAngle={4} dataKey="value">
                  {severityData.map((entry: any, idx: number) => (
                    <Cell key={`cell-${idx}`} fill={entry.color} />
                  ))}
                </Pie>
                <Tooltip contentStyle={{ backgroundColor: '#0f172a', borderColor: '#1e293b', borderRadius: '8px', fontSize: '12px' }} />
                <Legend wrapperStyle={{ fontSize: '11px', color: '#94a3b8' }} />
              </PieChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* Chart 3: Attack Type Distribution */}
        <div className="p-5 bg-cyber-card border border-cyber-border rounded-xl space-y-3">
          <h3 className="text-xs font-mono font-bold text-cyan-400 uppercase tracking-wider flex items-center">
            <Layers className="w-4 h-4 mr-1.5" /> Attack Type Vectors
          </h3>
          <div className="h-60">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart layout="vertical" data={attackTypeData}>
                <CartesianGrid strokeDasharray="3 3" stroke="#1e293b" />
                <XAxis type="number" stroke="#64748b" fontSize={11} />
                <YAxis dataKey="type" type="category" stroke="#94a3b8" fontSize={10} width={90} />
                <Tooltip contentStyle={{ backgroundColor: '#0f172a', borderColor: '#1e293b', borderRadius: '8px', fontSize: '12px' }} />
                <Bar dataKey="count" fill="#f59e0b" radius={[0, 4, 4, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* Chart 4: Logs by Industrial Device */}
        <div className="p-5 bg-cyber-card border border-cyber-border rounded-xl space-y-3">
          <h3 className="text-xs font-mono font-bold text-cyan-400 uppercase tracking-wider flex items-center">
            <Cpu className="w-4 h-4 mr-1.5" /> Logs by Industrial Asset
          </h3>
          <div className="h-60">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={deviceData}>
                <CartesianGrid strokeDasharray="3 3" stroke="#1e293b" />
                <XAxis dataKey="device" stroke="#64748b" fontSize={10} />
                <YAxis stroke="#64748b" fontSize={11} />
                <Tooltip contentStyle={{ backgroundColor: '#0f172a', borderColor: '#1e293b', borderRadius: '8px', fontSize: '12px' }} />
                <Bar dataKey="count" fill="#38bdf8" radius={[4, 4, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* Chart 5: Top Suspicious IP Addresses */}
        <div className="p-5 bg-cyber-card border border-cyber-border rounded-xl space-y-3">
          <h3 className="text-xs font-mono font-bold text-cyan-400 uppercase tracking-wider flex items-center">
            <Globe className="w-4 h-4 mr-1.5" /> Top Suspicious Source IPs
          </h3>
          <div className="space-y-2.5">
            {topIps.map((ipObj: any) => (
              <div key={ipObj.ip} className="flex items-center justify-between p-2.5 bg-slate-900/80 rounded-lg border border-slate-800 font-mono text-xs">
                <div>
                  <div className="text-slate-100 font-bold">{ipObj.ip}</div>
                  <div className="text-[10px] text-slate-500">{ipObj.events} Security Events</div>
                </div>
                <div className="text-right">
                  <RiskBadge score={ipObj.risk} />
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Recent Threats Overview Table */}
      <div className="p-6 bg-cyber-card border border-cyber-border rounded-xl space-y-4">
        <div className="flex items-center justify-between">
          <h3 className="text-xs font-mono font-bold text-cyan-400 uppercase tracking-wider flex items-center">
            <ShieldAlert className="w-4 h-4 mr-1.5" /> Recent Detected Industrial Threats
          </h3>
          <span className="text-xs text-slate-400 font-mono">Click row to inspect threat details</span>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full text-left font-mono text-xs">
            <thead className="bg-slate-900 text-slate-400 uppercase border-b border-cyber-border">
              <tr>
                <th className="p-3">Threat ID</th>
                <th className="p-3">Timestamp</th>
                <th className="p-3">Source IP</th>
                <th className="p-3">Target Asset</th>
                <th className="p-3">Attack Type</th>
                <th className="p-3">Severity</th>
                <th className="p-3">Risk Score</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-800/60">
              {threats.slice(0, 5).map(t => (
                <tr
                  key={t.threatId}
                  onClick={() => setSelectedThreat(t)}
                  className="hover:bg-slate-900/80 cursor-pointer transition-colors"
                >
                  <td className="p-3 font-bold text-cyan-400">{t.threatId}</td>
                  <td className="p-3 text-slate-400">{new Date(t.timestamp).toLocaleTimeString()}</td>
                  <td className="p-3 text-slate-200">{t.sourceIP}</td>
                  <td className="p-3 text-emerald-400 font-bold">{t.device}</td>
                  <td className="p-3 text-slate-300">{t.type}</td>
                  <td className="p-3"><SeverityBadge severity={t.severity} size="sm" /></td>
                  <td className="p-3"><RiskBadge score={t.riskScore} /></td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};
