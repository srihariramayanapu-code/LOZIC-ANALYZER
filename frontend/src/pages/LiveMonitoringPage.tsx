import React, { useState, useEffect } from 'react';
import { Radio, Play, Pause, Terminal } from 'lucide-react';
import { SeverityBadge } from '../components/common/SeverityBadge';

interface LiveEvent {
  id: string;
  timestamp: string;
  sourceIP: string;
  device: string;
  event: string;
  severity: string;
  protocol: string;
}

export const LiveMonitoringPage: React.FC = () => {
  const [events, setEvents] = useState<LiveEvent[]>([
    { id: '1', timestamp: '14:22:31', sourceIP: '192.168.1.105', device: 'PLC-04', event: 'Failed PLC Login', severity: 'HIGH', protocol: 'S7Comm' },
    { id: '2', timestamp: '14:22:35', sourceIP: '10.0.0.45', device: 'SCADA-01', event: 'Port Scan Detected', severity: 'CRITICAL', protocol: 'TCP' },
    { id: '3', timestamp: '14:22:39', sourceIP: '192.168.1.20', device: 'HMI-01', event: 'Normal SCADA Request', severity: 'SAFE', protocol: 'Modbus' },
    { id: '4', timestamp: '14:22:44', sourceIP: '10.0.0.77', device: 'PLC-02', event: 'Unauthorized Access', severity: 'HIGH', protocol: 'Modbus' }
  ]);

  const [isPaused, setIsPaused] = useState(false);
  const [speed, setSpeed] = useState<number>(2000);

  useEffect(() => {
    if (isPaused) return;

    // Connect to WebSocket server or stream simulator
    let ws: WebSocket | null = null;

    try {
      ws = new WebSocket('ws://localhost:5000/ws/live-events');
      ws.onmessage = (msg) => {
        try {
          const parsed = JSON.parse(msg.data);
          if (parsed.type === 'EVENT' && parsed.data) {
            setEvents(prev => [parsed.data, ...prev.slice(0, 49)]);
          }
        } catch (e) {}
      };
    } catch (e) {}

    // Interval fallback simulation
    const samplePool: LiveEvent[] = [
      { id: '', timestamp: '', sourceIP: '192.168.1.105', device: 'PLC-04', event: 'Repeated S7Comm Auth Failure', severity: 'HIGH', protocol: 'S7Comm' },
      { id: '', timestamp: '', sourceIP: '10.0.0.45', device: 'SCADA-01', event: 'SYN Flood Port Scan', severity: 'CRITICAL', protocol: 'TCP' },
      { id: '', timestamp: '', sourceIP: '10.0.0.77', device: 'PLC-02', event: 'Unauthorized Modbus Register Write', severity: 'CRITICAL', protocol: 'Modbus' },
      { id: '', timestamp: '', sourceIP: '192.168.1.210', device: 'WORKSTATION-09', event: 'Powershell Execution Detected', severity: 'CRITICAL', protocol: 'SMB' },
      { id: '', timestamp: '', sourceIP: '192.168.1.20', device: 'HMI-02', event: 'Normal SCADA Telemetry Read', severity: 'SAFE', protocol: 'Modbus' }
    ];

    const timer = setInterval(() => {
      const randomEvt = samplePool[Math.floor(Math.random() * samplePool.length)];
      const now = new Date();
      const timeStr = now.toTimeString().split(' ')[0];
      const newEvt: LiveEvent = {
        ...randomEvt,
        id: `evt-${Date.now()}`,
        timestamp: timeStr
      };
      setEvents(prev => [newEvt, ...prev.slice(0, 49)]);
    }, speed);

    return () => {
      clearInterval(timer);
      if (ws) ws.close();
    };
  }, [isPaused, speed]);

  return (
    <div className="space-y-6 font-sans">
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 border-b border-cyber-border pb-4">
        <div>
          <h1 className="text-xl font-bold text-slate-100 flex items-center">
            <Radio className="w-6 h-6 text-rose-400 mr-2 animate-pulse" /> Live Telemetry Console & Stream Monitor
          </h1>
          <p className="text-xs font-mono text-slate-400 mt-1">
            Real-time streaming event stream ingesting industrial network traffic across SCADA, PLC, and HMI nodes.
          </p>
        </div>

        {/* Console Controls */}
        <div className="flex items-center space-x-3 font-mono text-xs">
          <button
            onClick={() => setIsPaused(!isPaused)}
            className={`px-4 py-2 rounded-xl border font-bold flex items-center space-x-1.5 transition-all ${
              isPaused
                ? 'bg-emerald-950 text-emerald-400 border-emerald-800'
                : 'bg-rose-950 text-rose-400 border-rose-800'
            }`}
          >
            {isPaused ? <Play className="w-4 h-4" /> : <Pause className="w-4 h-4" />}
            <span>{isPaused ? 'RESUME STREAM' : 'PAUSE STREAM'}</span>
          </button>

          <select
            value={speed}
            onChange={(e) => setSpeed(Number(e.target.value))}
            className="px-3 py-2 bg-slate-900 border border-slate-800 text-slate-200 rounded-xl focus:outline-none"
          >
            <option value={1000}>Speed: Fast (1s)</option>
            <option value={2000}>Speed: Normal (2s)</option>
            <option value={4000}>Speed: Slow (4s)</option>
          </select>

          <button
            onClick={() => setEvents([])}
            className="px-3 py-2 bg-slate-900 hover:bg-slate-800 text-slate-400 hover:text-slate-200 border border-slate-800 rounded-xl"
          >
            Clear Log Console
          </button>
        </div>
      </div>

      {/* Terminal Event Console */}
      <div className="p-6 bg-slate-950 border border-cyber-border rounded-2xl font-mono text-xs shadow-2xl space-y-4">
        <div className="flex items-center justify-between text-slate-500 pb-3 border-b border-slate-800">
          <span className="flex items-center text-cyan-400"><Terminal className="w-4 h-4 mr-2" /> SCADA LIVE STREAMING TERMINAL</span>
          <span className="text-[11px]">{events.length} Events Ingested</span>
        </div>

        <div className="space-y-2 max-h-[60vh] overflow-y-auto pr-2">
          {events.length === 0 ? (
            <div className="py-12 text-center text-slate-600">Waiting for live telemetry packets...</div>
          ) : (
            events.map((evt) => {
              const isCritical = evt.severity === 'CRITICAL';
              return (
                <div
                  key={evt.id}
                  className={`p-3 rounded-lg border transition-all flex items-center justify-between ${
                    isCritical
                      ? 'bg-rose-950/40 border-rose-800/80 shadow-lg shadow-rose-950/40 animate-pulse-slow'
                      : 'bg-slate-900/80 border-slate-800/80 hover:bg-slate-900'
                  }`}
                >
                  <div className="flex items-center space-x-4">
                    <span className="text-slate-500 font-bold">{evt.timestamp}</span>
                    <span className="text-cyan-400 font-bold">{evt.sourceIP}</span>
                    <span className="text-emerald-400 font-semibold">{evt.device}</span>
                    <span className="text-slate-200">{evt.event}</span>
                  </div>
                  <div className="flex items-center space-x-3">
                    <span className="text-slate-400 text-[10px]">{evt.protocol}</span>
                    <SeverityBadge severity={evt.severity} size="sm" />
                  </div>
                </div>
              );
            })
          )}
        </div>
      </div>
    </div>
  );
};
