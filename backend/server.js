import express from 'express';
import cors from 'cors';
import dotenv from 'dotenv';
import http from 'http';
import { WebSocketServer, WebSocket } from 'ws';
import { connectDB } from './config/db.js';

import authRoutes from './routes/authRoutes.js';
import logRoutes from './routes/logRoutes.js';
import threatRoutes from './routes/threatRoutes.js';
import incidentRoutes from './routes/incidentRoutes.js';
import assetRoutes from './routes/assetRoutes.js';
import ipRoutes from './routes/ipRoutes.js';
import dashboardRoutes from './routes/dashboardRoutes.js';
import reportRoutes from './routes/reportRoutes.js';

dotenv.config();

const app = express();
const PORT = process.env.PORT || 5000;

app.use(cors());
app.use(express.json({ limit: '10mb' }));
app.use(express.urlencoded({ extended: true, limit: '10mb' }));

// REST API Endpoints
app.use('/api/auth', authRoutes);
app.use('/api/logs', logRoutes);
app.use('/api/threats', threatRoutes);
app.use('/api/incidents', incidentRoutes);
app.use('/api/assets', assetRoutes);
app.use('/api/ip-intelligence', ipRoutes);
app.use('/api/dashboard', dashboardRoutes);
app.use('/api/reports', reportRoutes);

app.get('/', (req, res) => {
  res.json({
    status: 'OK',
    message: 'Industrial Cybersecurity Log Analyzer API is running.',
    frontendUrl: 'http://localhost:5173',
    healthCheck: 'http://localhost:5000/api/health'
  });
});

app.get('/api/health', (req, res) => {
  res.json({ status: 'OK', system: 'Industrial SOC Log Analyzer API', timestamp: new Date() });
});

const server = http.createServer(app);

// WebSocket Server for Live Event Broadcasting
const wss = new WebSocketServer({ server, path: '/ws/live-events' });

const sampleLiveEvents = [
  { timestamp: '14:22:31', sourceIP: '192.168.1.105', device: 'PLC-04', event: 'Failed PLC Login', severity: 'HIGH', protocol: 'S7Comm' },
  { timestamp: '14:22:35', sourceIP: '10.0.0.45', device: 'SCADA-01', event: 'Port Scan Detected', severity: 'CRITICAL', protocol: 'TCP' },
  { timestamp: '14:22:39', sourceIP: '192.168.1.20', device: 'HMI-01', event: 'Normal SCADA Request', severity: 'SAFE', protocol: 'Modbus' },
  { timestamp: '14:22:44', sourceIP: '10.0.0.77', device: 'PLC-02', event: 'Unauthorized Access', severity: 'HIGH', protocol: 'Modbus' },
  { timestamp: '14:22:50', sourceIP: '192.168.1.210', device: 'WORKSTATION-09', event: 'Powershell Execution', severity: 'CRITICAL', protocol: 'SMB' },
  { timestamp: '14:22:55', sourceIP: '172.16.0.12', device: 'DB-SERVER-01', event: 'SQL Metacharacter Detected', severity: 'HIGH', protocol: 'MySQL' },
  { timestamp: '14:23:01', sourceIP: '192.168.1.15', device: 'IOT-GATEWAY-01', event: 'Telemetry Ping OK', severity: 'SAFE', protocol: 'MQTT' }
];

let eventIndex = 0;

wss.on('connection', (ws) => {
  console.log('[WS] Client connected to Live Stream');
  ws.send(JSON.stringify({ type: 'INIT', message: 'Connected to Industrial Live Log Stream' }));

  const interval = setInterval(() => {
    if (ws.readyState === WebSocket.OPEN) {
      const baseEvt = sampleLiveEvents[eventIndex % sampleLiveEvents.length];
      eventIndex++;
      const now = new Date();
      const timeStr = now.toTimeString().split(' ')[0];
      const liveEvt = { ...baseEvt, timestamp: timeStr, id: `evt-${Date.now()}` };
      ws.send(JSON.stringify({ type: 'EVENT', data: liveEvt }));
    }
  }, 2500);

  ws.on('close', () => {
    clearInterval(interval);
    console.log('[WS] Client disconnected');
  });
});

// Start Server
connectDB().then(() => {
  server.listen(PORT, () => {
    console.log(`[SERVER] Industrial Cybersecurity Log Analyzer running on http://localhost:${PORT}`);
  });
});
