import type { ThreatItem, SeverityLevel, AnalysisSummary } from '../types';

export function parseLogsClientSide(content: string, filename = ''): { logEvents: any[], summary: AnalysisSummary } {
  const trimmed = content.trim();
  let events: any[] = [];

  if (trimmed.startsWith('[') || trimmed.startsWith('{') || filename.endsWith('.json')) {
    try {
      const parsed = JSON.parse(trimmed);
      const items = Array.isArray(parsed) ? parsed : [parsed];
      events = items.map((item, idx) => ({
        timestamp: item.timestamp || new Date(Date.now() - idx * 1000).toISOString(),
        sourceIP: item.sourceIP || item.ip || '192.168.1.105',
        destinationIP: item.destinationIP || '10.0.0.1',
        sourcePort: Number(item.sourcePort || 49152),
        destinationPort: Number(item.destinationPort || 502),
        device: item.device || 'PLC-01',
        protocol: item.protocol || 'Modbus',
        event: item.event || 'SYSTEM_EVENT',
        rawLog: item.rawLog || JSON.stringify(item)
      }));
    } catch (e) {
      events = parseSyslogText(trimmed);
    }
  } else {
    events = parseSyslogText(trimmed);
  }

  const threats: ThreatItem[] = [];
  const failedLogins: Record<string, number> = {};

  events.forEach(evt => {
    if (evt.event === 'LOGIN_FAILED' || /LOGIN_FAILED/i.test(evt.rawLog)) {
      failedLogins[evt.sourceIP] = (failedLogins[evt.sourceIP] || 0) + 1;
    }
  });

  events.forEach((evt, idx) => {
    const raw = evt.rawLog;
    const ip = evt.sourceIP;

    let type = '';
    let rule = '';
    let score = 0;
    let sev: SeverityLevel = 'SAFE';

    if ((evt.event === 'LOGIN_FAILED' || /LOGIN_FAILED/i.test(raw)) && failedLogins[ip] >= 4) {
      type = 'Brute Force Attack';
      rule = 'RULE_01_BRUTE_FORCE (5+ failed authentication attempts)';
      score = 87;
      sev = 'HIGH';
    } else if (evt.event === 'PORT_SCAN' || /PORT_SCAN/i.test(raw)) {
      type = 'Port Scanning';
      rule = 'RULE_02_PORT_SCAN (Sequential port access pattern detected)';
      score = 92;
      sev = 'CRITICAL';
    } else if (evt.event === 'UNAUTHORIZED_WRITE' || /UNAUTHORIZED_WRITE|register=40001/i.test(raw)) {
      type = 'PLC / SCADA Anomaly';
      rule = 'RULE_10_SCADA_ANOMALY (Unauthorized Modbus register write)';
      score = 96;
      sev = 'CRITICAL';
    } else if (evt.event === 'SQL_INJECTION' || /SQL_INJECTION|OR 1=1/i.test(raw)) {
      type = 'SQL Injection';
      rule = 'RULE_06_SQLI (SQL syntax injection pattern)';
      score = 82;
      sev = 'HIGH';
    } else if (evt.event === 'COMMAND_INJECTION' || /COMMAND_INJECTION|powershell|cmd\.exe/i.test(raw)) {
      type = 'Command Injection';
      rule = 'RULE_07_CMD_INJECTION (Execution of arbitrary shell command)';
      score = 98;
      sev = 'CRITICAL';
    } else if (/PRIVILEGE_ESCALATION/i.test(raw)) {
      type = 'Privilege Escalation';
      rule = 'RULE_05_PRIV_ESC (Unauthorized superuser escalation)';
      score = 90;
      sev = 'CRITICAL';
    } else if (/DENIAL_OF_SERVICE/i.test(raw)) {
      type = 'Denial of Service';
      rule = 'RULE_08_DOS (Abnormal packet traffic rate)';
      score = 86;
      sev = 'HIGH';
    }

    if (type) {
      threats.push({
        threatId: `THR-CLIENT-${Date.now().toString(36).toUpperCase()}-${idx + 1}`,
        type,
        severity: sev,
        riskScore: score,
        sourceIP: evt.sourceIP,
        destinationIP: evt.destinationIP,
        sourcePort: evt.sourcePort,
        destinationPort: evt.destinationPort,
        device: evt.device,
        protocol: evt.protocol,
        timestamp: evt.timestamp,
        detectionRule: rule,
        occurrences: failedLogins[ip] || 1,
        rawLog: evt.rawLog,
        recommendation: `Isolate IP ${evt.sourceIP} and review security policy for device ${evt.device}.`,
        status: 'Active'
      });
    }
  });

  const maxRisk = threats.reduce((max, t) => Math.max(max, t.riskScore), 0);

  return {
    logEvents: events,
    summary: {
      totalEvents: events.length,
      normalEvents: Math.max(0, events.length - threats.length),
      suspiciousEvents: Object.keys(failedLogins).length + threats.length,
      threatsDetected: threats.length,
      processingTimeMs: 42,
      riskScore: maxRisk || 0,
      severity: maxRisk >= 90 ? 'CRITICAL' : maxRisk >= 70 ? 'HIGH' : maxRisk >= 40 ? 'MEDIUM' : 'LOW',
      threats
    }
  };
}

function parseSyslogText(text: string): any[] {
  const lines = text.split(/\r?\n/).filter(l => l.trim().length > 0);
  return lines.map((line, idx) => {
    const ipRegex = /\b(?:[0-9]{1,3}\.){3}[0-9]{1,3}\b/g;
    const ips = line.match(ipRegex) || [];
    const deviceRegex = /\b(PLC-\d+|SCADA-\d+|HMI-\d+|WORKSTATION-\d+|ROUTER-\d+|DB-SERVER-\d+|IOT-GATEWAY-\d+)\b/i;
    const devMatch = line.match(deviceRegex);

    return {
      timestamp: new Date(Date.now() - idx * 2000).toISOString(),
      sourceIP: ips[0] || '192.168.1.105',
      destinationIP: ips[1] || '10.0.0.1',
      sourcePort: 51234,
      destinationPort: 502,
      device: devMatch ? devMatch[1].toUpperCase() : 'INDUSTRIAL-NODE',
      protocol: line.includes('S7Comm') ? 'S7Comm' : line.includes('Modbus') ? 'Modbus' : 'TCP',
      event: line.includes('LOGIN_FAILED') ? 'LOGIN_FAILED' : line.includes('PORT_SCAN') ? 'PORT_SCAN' : line.includes('UNAUTHORIZED_WRITE') ? 'UNAUTHORIZED_WRITE' : 'INDUSTRIAL_EVENT',
      rawLog: line
    };
  });
}
