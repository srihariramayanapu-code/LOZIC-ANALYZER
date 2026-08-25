/**
 * Log Parser Service
 * Handles parsing of syslog text lines, CSV content, and JSON arrays/objects into structured log event objects.
 */

export function parseLogsContent(content, filename = '') {
  const trimmed = content.trim();

  // Try JSON parsing
  if (trimmed.startsWith('[') || trimmed.startsWith('{') || filename.endsWith('.json')) {
    try {
      const parsed = JSON.parse(trimmed);
      const items = Array.isArray(parsed) ? parsed : [parsed];
      return items.map((item, idx) => normalizeLogItem(item, idx));
    } catch (e) {
      // Fallback to line parsing if JSON parse fails
    }
  }

  // Try CSV parsing
  if (filename.endsWith('.csv') || (trimmed.includes(',') && trimmed.includes('\n') && trimmed.includes('timestamp'))) {
    const lines = trimmed.split(/\r?\n/).filter(line => line.trim().length > 0);
    if (lines.length > 0) {
      const headers = lines[0].split(',').map(h => h.trim().replace(/^"|"$/g, ''));
      if (headers.includes('timestamp') || headers.includes('event') || headers.includes('sourceIP')) {
        const events = [];
        for (let i = 1; i < lines.length; i++) {
          const values = parseCSVLine(lines[i]);
          if (values.length >= headers.length) {
            const item = {};
            headers.forEach((h, idx) => {
              item[h] = values[idx];
            });
            events.push(normalizeLogItem(item, i));
          }
        }
        if (events.length > 0) return events;
      }
    }
  }

  // Fallback to Syslog / Text Line parsing (.log, .txt)
  const lines = trimmed.split(/\r?\n/).filter(line => line.trim().length > 0);
  return lines.map((line, idx) => parseSyslogLine(line, idx));
}

function parseCSVLine(text) {
  const result = [];
  let cur = '';
  let inQuotes = false;

  for (let i = 0; i < text.length; i++) {
    const char = text[i];
    if (char === '"') {
      inQuotes = !inQuotes;
    } else if (char === ',' && !inQuotes) {
      result.push(cur.trim());
      cur = '';
    } else {
      cur += char;
    }
  }
  result.push(cur.trim());
  return result;
}

function parseSyslogLine(line, index) {
  // Pattern: 2026-08-25 14:20:42 WARN PLC-04 192.168.1.105 LOGIN_FAILED user=admin protocol=S7Comm port=102
  const ipRegex = /\b(?:[0-9]{1,3}\.){3}[0-9]{1,3}\b/g;
  const ips = line.match(ipRegex) || [];
  const sourceIP = ips[0] || '192.168.1.100';
  const destinationIP = ips[1] || '10.0.0.1';

  const dateRegex = /\b\d{4}-\d{2}-\d{2}[ T]\d{2}:\d{2}:\d{2}(?:\.\d+)?Z?\b/;
  const dateMatch = line.match(dateRegex);
  const timestamp = dateMatch ? new Date(dateMatch[0]).toISOString() : new Date(Date.now() - index * 1000).toISOString();

  // Extract device name (e.g. PLC-01, SCADA-02, HMI-01, ROUTER-01)
  const deviceRegex = /\b(PLC-\d+|SCADA-\d+|HMI-\d+|WORKSTATION-\d+|ROUTER-\d+|DB-SERVER-\d+|IOT-GATEWAY-\d+)\b/i;
  const deviceMatch = line.match(deviceRegex);
  const device = deviceMatch ? deviceMatch[1].toUpperCase() : 'INDUSTRIAL-NODE';

  // Protocol extraction
  const protocolRegex = /\b(Modbus|S7Comm|DNP3|EtherNet\/IP|BACnet|TCP|UDP|HTTP|HTTPS|MySQL|SMB|MQTT)\b/i;
  const protoMatch = line.match(protocolRegex);
  const protocol = protoMatch ? protoMatch[1] : 'Modbus';

  // Event extraction
  const eventKeywords = [
    'LOGIN_FAILED', 'LOGIN_SUCCESS', 'PORT_SCAN', 'UNAUTHORIZED_WRITE',
    'SQL_INJECTION', 'COMMAND_INJECTION', 'DENIAL_OF_SERVICE', 'PRIVILEGE_ESCALATION',
    'SCADA_CONFIG_CHANGE', 'SCADA_REQUEST', 'TELEMETRY_OK'
  ];
  let event = 'SYSTEM_EVENT';
  for (const kw of eventKeywords) {
    if (line.includes(kw)) {
      event = kw;
      break;
    }
  }

  // Ports
  const portMatch = line.match(/port=(\d+)/i) || line.match(/ports=([0-9,]+)/i);
  const destinationPort = portMatch ? parseInt(portMatch[1], 10) || 502 : 502;
  const sourcePort = Math.floor(Math.random() * 20000) + 40000;

  return {
    timestamp,
    sourceIP,
    destinationIP,
    sourcePort,
    destinationPort,
    device,
    protocol,
    event,
    rawLog: line
  };
}

function normalizeLogItem(item, idx) {
  return {
    timestamp: item.timestamp ? new Date(item.timestamp).toISOString() : new Date(Date.now() - idx * 1000).toISOString(),
    sourceIP: item.sourceIP || item.source_ip || item.ip || '192.168.1.105',
    destinationIP: item.destinationIP || item.destination_ip || item.dest_ip || '10.0.0.1',
    sourcePort: Number(item.sourcePort || item.source_port || 49152),
    destinationPort: Number(item.destinationPort || item.destination_port || 502),
    device: item.device || item.device_name || item.hostname || 'PLC-01',
    protocol: item.protocol || 'Modbus',
    event: item.event || item.action || item.message || 'INDUSTRIAL_EVENT',
    rawLog: item.rawLog || item.raw || JSON.stringify(item)
  };
}
