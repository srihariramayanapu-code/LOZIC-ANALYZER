/**
 * Mock / In-Memory Storage & Pre-populated Industrial Dataset
 * Ensures complete application functionality even if MongoDB is not running locally.
 */

import bcrypt from 'bcryptjs';

const salt = bcrypt.genSaltSync(10);
const hashedAdminPassword = bcrypt.hashSync('Admin@123', salt);
const hashedAnalystPassword = bcrypt.hashSync('Analyst@123', salt);
const hashedViewerPassword = bcrypt.hashSync('Viewer@123', salt);

export const mockUsers = [
  {
    id: 'usr-1',
    name: 'Industrial Admin',
    email: 'admin@industrialsec.com',
    password: hashedAdminPassword,
    role: 'Admin',
    createdAt: new Date('2026-01-10').toISOString()
  },
  {
    id: 'usr-2',
    name: 'Security Analyst',
    email: 'analyst@industrialsec.com',
    password: hashedAnalystPassword,
    role: 'Security Analyst',
    createdAt: new Date('2026-02-15').toISOString()
  },
  {
    id: 'usr-3',
    name: 'SOC Viewer',
    email: 'viewer@industrialsec.com',
    password: hashedViewerPassword,
    role: 'Viewer',
    createdAt: new Date('2026-03-01').toISOString()
  }
];

export const mockAssets = [
  {
    assetId: 'AST-PLC-01',
    name: 'PLC-01 Primary Control',
    type: 'PLC',
    ipAddress: '192.168.1.20',
    location: 'Turbine Floor Substation 1',
    status: 'Online',
    riskLevel: 'Low',
    lastActivity: '2026-08-25T14:20:31Z'
  },
  {
    assetId: 'AST-PLC-02',
    name: 'PLC-02 Valve Actuator',
    type: 'PLC',
    ipAddress: '10.0.0.77',
    location: 'Chemical Feed Line B',
    status: 'Warning',
    riskLevel: 'High',
    lastActivity: '2026-08-25T14:21:45Z'
  },
  {
    assetId: 'AST-PLC-04',
    name: 'PLC-04 Cooling Tower',
    type: 'PLC',
    ipAddress: '192.168.1.105',
    location: 'HVAC Plant Bay 4',
    status: 'Compromised',
    riskLevel: 'Critical',
    lastActivity: '2026-08-25T14:20:45Z'
  },
  {
    assetId: 'AST-SCADA-01',
    name: 'SCADA Master Server 01',
    type: 'SCADA Server',
    ipAddress: '10.0.0.45',
    location: 'Central Control Room Desk 1',
    status: 'Warning',
    riskLevel: 'Critical',
    lastActivity: '2026-08-25T14:21:03Z'
  },
  {
    assetId: 'AST-SCADA-02',
    name: 'SCADA Backup Historian',
    type: 'SCADA Server',
    ipAddress: '192.168.1.105',
    location: 'Data Center Rack 4',
    status: 'Online',
    riskLevel: 'High',
    lastActivity: '2026-08-25T14:26:00Z'
  },
  {
    assetId: 'AST-HMI-02',
    name: 'HMI Operator Panel 02',
    type: 'HMI',
    ipAddress: '192.168.1.30',
    location: 'Assembly Line 2 Terminal',
    status: 'Online',
    riskLevel: 'Low',
    lastActivity: '2026-08-25T14:21:17Z'
  },
  {
    assetId: 'AST-RTR-01',
    name: 'Industrial Border Router',
    type: 'Industrial Router',
    ipAddress: '10.0.0.99',
    location: 'Network Closet 02',
    status: 'Warning',
    riskLevel: 'High',
    lastActivity: '2026-08-25T14:23:00Z'
  },
  {
    assetId: 'AST-IOT-01',
    name: 'IoT Sensor Gateway',
    type: 'IoT Gateway',
    ipAddress: '192.168.1.15',
    location: 'Vibration Monitoring Grid',
    status: 'Online',
    riskLevel: 'Safe',
    lastActivity: '2026-08-25T14:24:10Z'
  },
  {
    assetId: 'AST-DB-01',
    name: 'Process Historian DB',
    type: 'Database Server',
    ipAddress: '172.16.0.12',
    location: 'Data Center Rack 2',
    status: 'Warning',
    riskLevel: 'High',
    lastActivity: '2026-08-25T14:22:01Z'
  },
  {
    assetId: 'AST-WKS-09',
    name: 'Engineering Workstation 09',
    type: 'Engineering Workstation',
    ipAddress: '192.168.1.210',
    location: 'Engineering Office Lab 3',
    status: 'Compromised',
    riskLevel: 'Critical',
    lastActivity: '2026-08-25T14:22:15Z'
  }
];

export const mockThreats = [
  {
    threatId: 'THR-BRUTE-01',
    type: 'Brute Force Attack',
    severity: 'HIGH',
    riskScore: 87,
    sourceIP: '192.168.1.105',
    destinationIP: '192.168.1.14',
    sourcePort: 51237,
    destinationPort: 102,
    device: 'PLC-04',
    protocol: 'S7Comm',
    timestamp: '2026-08-25T14:20:45Z',
    detectionRule: 'RULE_01_BRUTE_FORCE (5+ failed login attempts within 5 minutes)',
    occurrences: 28,
    rawLog: '2026-08-25 14:20:45 ALERT PLC-04 192.168.1.105 LOGIN_FAILED user=admin protocol=S7Comm port=102',
    recommendation: 'Block source IP 192.168.1.105, investigate authentication logs, and verify whether affected PLC account has been compromised.',
    status: 'Active'
  },
  {
    threatId: 'THR-SCAN-02',
    type: 'Port Scanning',
    severity: 'CRITICAL',
    riskScore: 92,
    sourceIP: '10.0.0.45',
    destinationIP: '10.0.0.1',
    sourcePort: 60001,
    destinationPort: 80,
    device: 'SCADA-01',
    protocol: 'TCP',
    timestamp: '2026-08-25T14:21:03Z',
    detectionRule: 'RULE_02_PORT_SCAN (Sequential connection attempts across multiple TCP/UDP ports)',
    occurrences: 45,
    rawLog: '2026-08-25 14:21:03 ALERT SCADA-01 10.0.0.45 PORT_SCAN ports=21,22,23,80,443,502,102',
    recommendation: 'Isolate source device at IP 10.0.0.45, inspect firewall rules, and audit network access control lists.',
    status: 'Active'
  },
  {
    threatId: 'THR-PLC-03',
    type: 'PLC / SCADA Anomaly',
    severity: 'CRITICAL',
    riskScore: 96,
    sourceIP: '10.0.0.77',
    destinationIP: '192.168.1.12',
    sourcePort: 54321,
    destinationPort: 502,
    device: 'PLC-02',
    protocol: 'Modbus',
    timestamp: '2026-08-25T14:21:45Z',
    detectionRule: 'RULE_10_SCADA_ANOMALY (Unauthorized register modification on holding register 40001)',
    occurrences: 3,
    rawLog: '2026-08-25 14:21:45 ALERT PLC-02 10.0.0.77 UNAUTHORIZED_WRITE register=40001 value=0xFFFF protocol=Modbus',
    recommendation: 'Emergency isolation of PLC-02! Revert Modbus holding registers and check engineering workstation logs.',
    status: 'Active'
  },
  {
    threatId: 'THR-SQLI-04',
    type: 'SQL Injection',
    severity: 'HIGH',
    riskScore: 82,
    sourceIP: '172.16.0.12',
    destinationIP: '172.16.0.2',
    sourcePort: 34567,
    destinationPort: 3306,
    device: 'DB-SERVER-01',
    protocol: 'MySQL',
    timestamp: '2026-08-25T14:22:01Z',
    detectionRule: 'RULE_06_SQLI (Metacharacter injection pattern matching SQL syntax)',
    occurrences: 1,
    rawLog: '2026-08-25 14:22:01 WARN DB-SERVER-01 172.16.0.12 SQL_INJECTION payload="\' OR 1=1 --"',
    recommendation: 'Block IP 172.16.0.12 on WAF, patch database query parameters using parameterized statements.',
    status: 'Active'
  },
  {
    threatId: 'THR-CMDI-05',
    type: 'Command Injection',
    severity: 'CRITICAL',
    riskScore: 98,
    sourceIP: '192.168.1.210',
    destinationIP: '192.168.1.1',
    sourcePort: 55443,
    destinationPort: 445,
    device: 'WORKSTATION-09',
    protocol: 'SMB',
    timestamp: '2026-08-25T14:22:15Z',
    detectionRule: 'RULE_07_CMD_INJECTION (Execution of arbitrary powershell download cradle binary)',
    occurrences: 2,
    rawLog: '2026-08-25 14:22:15 ALERT WORKSTATION-09 192.168.1.210 COMMAND_INJECTION command="cmd.exe /c powershell"',
    recommendation: 'Block IP 192.168.1.210, terminate powershell process tree on WORKSTATION-09, isolate host machine.',
    status: 'Active'
  },
  {
    threatId: 'THR-DOS-06',
    type: 'Denial of Service',
    severity: 'HIGH',
    riskScore: 86,
    sourceIP: '10.0.0.99',
    destinationIP: '10.0.0.1',
    sourcePort: 44332,
    destinationPort: 443,
    device: 'ROUTER-01',
    protocol: 'TCP',
    timestamp: '2026-08-25T14:23:00Z',
    detectionRule: 'RULE_08_DOS (Abnormal request rate 1500 req/sec exceeding baseline threshold)',
    occurrences: 1500,
    rawLog: '2026-08-25 14:23:00 ALERT ROUTER-01 10.0.0.99 DENIAL_OF_SERVICE rate=1500req/sec protocol=TCP',
    recommendation: 'Enable rate-limiting and DDoS mitigation rules for 10.0.0.99, adjust traffic shaping policy.',
    status: 'Investigating'
  }
];

export const mockIncidents = [
  {
    incidentId: 'INC-2026-001',
    threatId: 'THR-BRUTE-01',
    title: 'S7Comm Brute Force Attack on Cooling PLC-04',
    severity: 'HIGH',
    status: 'Investigating',
    assignedTo: 'Security Analyst',
    source: '192.168.1.105',
    target: 'PLC-04',
    notes: [
      { author: 'Industrial Admin', text: 'Initiated credential lock on PLC-04 operator account.', time: '2026-08-25T14:25:00Z' },
      { author: 'Security Analyst', text: 'Inspecting firewall logs for IP 192.168.1.105.', time: '2026-08-25T14:28:10Z' }
    ],
    createdAt: '2026-08-25T14:21:00Z',
    resolvedAt: null
  },
  {
    incidentId: 'INC-2026-002',
    threatId: 'THR-PLC-03',
    title: 'Unauthorized Modbus Write to Holding Register 40001',
    severity: 'CRITICAL',
    status: 'New',
    assignedTo: 'Industrial Admin',
    source: '10.0.0.77',
    target: 'PLC-02',
    notes: [
      { author: 'System Alert', text: 'Automated alert trigger for critical Modbus register modification.', time: '2026-08-25T14:21:46Z' }
    ],
    createdAt: '2026-08-25T14:22:00Z',
    resolvedAt: null
  },
  {
    incidentId: 'INC-2026-003',
    threatId: 'THR-CMDI-05',
    title: 'Powershell Cradle Execution on Engineering Workstation 09',
    severity: 'CRITICAL',
    status: 'Contained',
    assignedTo: 'Security Analyst',
    source: '192.168.1.210',
    target: 'WORKSTATION-09',
    notes: [
      { author: 'Security Analyst', text: 'Workstation 09 network cable disconnected manually.', time: '2026-08-25T14:24:30Z' }
    ],
    createdAt: '2026-08-25T14:23:00Z',
    resolvedAt: null
  }
];

export const mockIpIntelligence = [
  {
    ip: '192.168.1.105',
    eventCount: 34,
    threatTypes: ['Brute Force Attack', 'SCADA Config Alteration'],
    firstSeen: '2026-08-25T14:15:00Z',
    lastSeen: '2026-08-25T14:26:00Z',
    riskScore: 88,
    status: 'Active'
  },
  {
    ip: '10.0.0.45',
    eventCount: 48,
    threatTypes: ['Port Scanning', 'Privilege Escalation'],
    firstSeen: '2026-08-25T14:10:00Z',
    lastSeen: '2026-08-25T14:25:30Z',
    riskScore: 92,
    status: 'Blocked'
  },
  {
    ip: '10.0.0.77',
    eventCount: 12,
    threatTypes: ['Unauthorized Modbus Write'],
    firstSeen: '2026-08-25T14:21:00Z',
    lastSeen: '2026-08-25T14:21:45Z',
    riskScore: 96,
    status: 'Blocked'
  },
  {
    ip: '172.16.0.12',
    eventCount: 5,
    threatTypes: ['SQL Injection'],
    firstSeen: '2026-08-25T14:20:00Z',
    lastSeen: '2026-08-25T14:22:01Z',
    riskScore: 82,
    status: 'Active'
  },
  {
    ip: '192.168.1.210',
    eventCount: 8,
    threatTypes: ['Command Injection'],
    firstSeen: '2026-08-25T14:18:00Z',
    lastSeen: '2026-08-25T14:22:15Z',
    riskScore: 98,
    status: 'Blocked'
  },
  {
    ip: '192.168.1.20',
    eventCount: 150,
    threatTypes: [],
    firstSeen: '2026-08-25T08:00:00Z',
    lastSeen: '2026-08-25T14:20:31Z',
    riskScore: 0,
    status: 'Whitelisted'
  }
];

export const mockLogs = [
  {
    timestamp: '2026-08-25T14:20:31Z',
    sourceIP: '192.168.1.20',
    destinationIP: '192.168.1.10',
    sourcePort: 49152,
    destinationPort: 502,
    device: 'PLC-01',
    protocol: 'Modbus',
    event: 'LOGIN_SUCCESS',
    rawLog: '2026-08-25 14:20:31 INFO PLC-01 192.168.1.20 LOGIN_SUCCESS user=operator'
  },
  {
    timestamp: '2026-08-25T14:20:45Z',
    sourceIP: '192.168.1.105',
    destinationIP: '192.168.1.14',
    sourcePort: 51237,
    destinationPort: 102,
    device: 'PLC-04',
    protocol: 'S7Comm',
    event: 'LOGIN_FAILED',
    rawLog: '2026-08-25 14:20:45 ALERT PLC-04 192.168.1.105 LOGIN_FAILED user=admin'
  },
  {
    timestamp: '2026-08-25T14:21:03Z',
    sourceIP: '10.0.0.45',
    destinationIP: '10.0.0.1',
    sourcePort: 60001,
    destinationPort: 80,
    device: 'SCADA-01',
    protocol: 'TCP',
    event: 'PORT_SCAN',
    rawLog: '2026-08-25 14:21:03 ALERT SCADA-01 10.0.0.45 PORT_SCAN ports=21,22,23,80,443'
  },
  {
    timestamp: '2026-08-25T14:21:45Z',
    sourceIP: '10.0.0.77',
    destinationIP: '192.168.1.12',
    sourcePort: 54321,
    destinationPort: 502,
    device: 'PLC-02',
    protocol: 'Modbus',
    event: 'UNAUTHORIZED_WRITE',
    rawLog: '2026-08-25 14:21:45 ALERT PLC-02 10.0.0.77 UNAUTHORIZED_WRITE register=40001'
  }
];
