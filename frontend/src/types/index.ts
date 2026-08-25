export type Role = 'Admin' | 'Security Analyst' | 'Viewer';

export interface User {
  id: string;
  name: string;
  email: string;
  role: Role;
}

export type SeverityLevel = 'CRITICAL' | 'HIGH' | 'MEDIUM' | 'LOW' | 'SAFE';

export interface LogEvent {
  id?: string;
  timestamp: string;
  sourceIP: string;
  destinationIP: string;
  sourcePort: number;
  destinationPort: number;
  device: string;
  protocol: string;
  event: string;
  rawLog: string;
}

export interface ThreatItem {
  threatId: string;
  type: string;
  severity: SeverityLevel;
  riskScore: number;
  sourceIP: string;
  destinationIP: string;
  sourcePort?: number;
  destinationPort?: number;
  device: string;
  protocol: string;
  timestamp: string;
  detectionRule: string;
  occurrences: number;
  rawLog: string;
  recommendation: string;
  status: 'Active' | 'Investigating' | 'Mitigated' | 'Dismissed';
}

export interface IncidentNote {
  author: string;
  text: string;
  time: string;
}

export type IncidentStatus = 'New' | 'Investigating' | 'Contained' | 'Resolved' | 'False Positive';

export interface IncidentItem {
  incidentId: string;
  threatId: string;
  title: string;
  severity: 'CRITICAL' | 'HIGH' | 'MEDIUM' | 'LOW';
  status: IncidentStatus;
  assignedTo: string;
  source?: string;
  target?: string;
  notes: IncidentNote[];
  createdAt: string;
  resolvedAt?: string | null;
}

export type AssetStatus = 'Online' | 'Offline' | 'Warning' | 'Compromised';
export type AssetRiskLevel = 'Critical' | 'High' | 'Medium' | 'Low' | 'Safe';

export interface AssetItem {
  assetId: string;
  name: string;
  type: 'PLC' | 'SCADA Server' | 'HMI' | 'Industrial Router' | 'IoT Gateway' | 'Database Server' | 'Engineering Workstation' | string;
  ipAddress: string;
  location: string;
  status: AssetStatus;
  riskLevel: AssetRiskLevel;
  lastActivity: string;
}

export interface IpIntelItem {
  ip: string;
  eventCount: number;
  threatTypes: string[];
  firstSeen: string;
  lastSeen: string;
  riskScore: number;
  status: 'Active' | 'Blocked' | 'Whitelisted';
}

export interface AnalysisSummary {
  totalEvents: number;
  normalEvents: number;
  suspiciousEvents: number;
  threatsDetected: number;
  processingTimeMs: number;
  riskScore: number;
  severity: SeverityLevel;
  threats: ThreatItem[];
}

export interface DashboardStats {
  totalLogs: number;
  totalThreats: number;
  criticalThreats: number;
  highThreats: number;
  mediumThreats: number;
  lowThreats: number;
  blockedIps: number;
  activeIncidents: number;
  systemHealth: number;
  overallRiskScore: number;
  trend: string;
}

export interface NotificationItem {
  id: string;
  title: string;
  message: string;
  severity: SeverityLevel;
  timestamp: string;
  read: boolean;
}
