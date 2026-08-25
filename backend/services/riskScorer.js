/**
 * Risk Scoring Engine
 * Assigns risk score (0-100) based on event type, target asset criticality, frequency, and attack pattern.
 */

const ASSET_CRITICALITY = {
  'PLC-01': 95,
  'PLC-02': 90,
  'PLC-04': 95,
  'SCADA-01': 100,
  'SCADA-02': 100,
  'HMI-01': 80,
  'HMI-02': 85,
  'DB-SERVER-01': 90,
  'ROUTER-01': 85,
  'WORKSTATION-09': 75,
  'IOT-GATEWAY-01': 70,
};

const BASE_SEVERITY_SCORES = {
  'Brute Force Attack': 80,
  'Port Scanning': 60,
  'Unauthorized Industrial Access': 85,
  'Malware / Suspicious Process': 88,
  'Privilege Escalation': 92,
  'SQL Injection': 82,
  'Command Injection': 95,
  'Denial of Service': 86,
  'Suspicious IP Activity': 65,
  'PLC / SCADA Anomaly': 96,
  'Unauthorized Modbus Write': 94,
  'Safe Event': 0,
};

export function calculateRiskScore(threatType, deviceName, occurrenceCount = 1, ipReputationScore = 50) {
  const baseScore = BASE_SEVERITY_SCORES[threatType] ?? 50;
  if (baseScore === 0) return 0;

  const assetWeight = (ASSET_CRITICALITY[deviceName] ?? 70) / 100;
  const countFactor = Math.min(20, (occurrenceCount - 1) * 3);
  const ipFactor = (ipReputationScore / 100) * 10;

  let finalScore = Math.round(baseScore * 0.7 + baseScore * 0.3 * assetWeight + countFactor + ipFactor);
  finalScore = Math.min(100, Math.max(1, finalScore));

  return finalScore;
}

export function getSeverityLevel(score) {
  if (score >= 90) return 'CRITICAL';
  if (score >= 70) return 'HIGH';
  if (score >= 40) return 'MEDIUM';
  if (score >= 1) return 'LOW';
  return 'SAFE';
}

export function generateRecommendation(threatType, deviceName, sourceIP) {
  switch (threatType) {
    case 'Brute Force Attack':
      return `Block source IP ${sourceIP}, reset affected PLC/system credentials, enable multi-factor authentication, and verify ladder logic code integrity on ${deviceName}.`;
    case 'Port Scanning':
      return `Isolate device at IP ${sourceIP}, inspect firewall rules, update network access control list (NACL), and run vulnerability scan on targeted ports.`;
    case 'Unauthorized Industrial Access':
      return `Immediately revoke access permissions for ${sourceIP}, audit user access logs for ${deviceName}, and notify the Industrial Security Response team.`;
    case 'Malware / Suspicious Process':
      return `Isolate ${deviceName} from network segment, initiate full endpoint antimalware scan, dump memory for forensics, and terminate suspicious process tree.`;
    case 'Privilege Escalation':
      return `Disable compromised administrative session from ${sourceIP}, revert unauthorized privilege grants, and review OS/SCADA security audit logs.`;
    case 'SQL Injection':
      return `Block IP ${sourceIP} on Web Application Firewall (WAF), patch database query parameters using parameterized statements, and audit DB logs.`;
    case 'Command Injection':
      return `Block source IP ${sourceIP}, terminate shell session on ${deviceName}, apply input sanitization patches, and isolate host machine.`;
    case 'Denial of Service':
      return `Enable rate-limiting and DDoS mitigation rules for ${sourceIP}, adjust traffic shaping policy on core industrial routers.`;
    case 'PLC / SCADA Anomaly':
    case 'Unauthorized Modbus Write':
      return `Emergency isolation of ${deviceName}! Revert Modbus holding registers, verify ladder logic checksums, and check engineering workstation logs for unauthorized changes.`;
    default:
      return `Monitor source IP ${sourceIP} for recurring suspicious behavior and maintain log auditing.`;
  }
}
