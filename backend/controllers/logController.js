import { parseLogsContent } from '../services/logParserService.js';
import { analyzeLogEvents } from '../services/threatDetectionEngine.js';
import { mockLogs, mockThreats, mockIpIntelligence } from '../services/mockStorage.js';
import { isDbConnected } from '../config/db.js';
import { Log } from '../models/Log.js';
import { Threat } from '../models/Threat.js';
import { IpIntel } from '../models/IpIntel.js';

export async function uploadAndAnalyzeLogs(req, res) {
  try {
    let fileContent = '';
    let filename = 'uploaded_log.txt';

    if (req.file) {
      fileContent = req.file.buffer.toString('utf-8');
      filename = req.file.originalname;
    } else if (req.body && req.body.rawContent) {
      fileContent = req.body.rawContent;
      filename = req.body.filename || 'manual_log.txt';
    } else if (req.body && req.body.useSample) {
      fileContent = `2026-08-25 14:20:31 INFO PLC-01 192.168.1.20 LOGIN_SUCCESS user=operator
2026-08-25 14:20:42 WARN PLC-04 192.168.1.105 LOGIN_FAILED user=admin
2026-08-25 14:20:43 WARN PLC-04 192.168.1.105 LOGIN_FAILED user=admin
2026-08-25 14:20:44 WARN PLC-04 192.168.1.105 LOGIN_FAILED user=admin
2026-08-25 14:20:45 ALERT PLC-04 192.168.1.105 LOGIN_FAILED user=admin
2026-08-25 14:21:03 ALERT SCADA-01 10.0.0.45 PORT_SCAN ports=21,22,23,80,443
2026-08-25 14:21:17 INFO HMI-02 192.168.1.30 SCADA_REQUEST protocol=Modbus
2026-08-25 14:21:45 ALERT PLC-02 10.0.0.77 UNAUTHORIZED_WRITE register=40001
2026-08-25 14:22:01 WARN DB-SERVER-01 172.16.0.12 SQL_INJECTION payload="' OR 1=1 --"
2026-08-25 14:22:15 ALERT WORKSTATION-09 192.168.1.210 COMMAND_INJECTION command="cmd.exe /c powershell"`;
      filename = 'sample_industrial_logs.log';
    } else {
      return res.status(400).json({ message: 'No log file or content provided.' });
    }

    const logEvents = parseLogsContent(fileContent, filename);
    const analysisResults = analyzeLogEvents(logEvents);

    // Save to storage
    if (isDbConnected()) {
      if (logEvents.length > 0) {
        await Log.insertMany(logEvents, { ordered: false }).catch(() => {});
      }
      if (analysisResults.threats.length > 0) {
        await Threat.insertMany(analysisResults.threats, { ordered: false }).catch(() => {});
      }
    } else {
      logEvents.forEach(evt => mockLogs.unshift(evt));
      analysisResults.threats.forEach(thr => {
        const existingIdx = mockThreats.findIndex(t => t.threatId === thr.threatId);
        if (existingIdx === -1) {
          mockThreats.unshift(thr);
        }
      });
      // Update IP Intelligence table
      analysisResults.threats.forEach(thr => {
        const ipItem = mockIpIntelligence.find(i => i.ip === thr.sourceIP);
        if (ipItem) {
          ipItem.eventCount += thr.occurrences;
          if (!ipItem.threatTypes.includes(thr.type)) {
            ipItem.threatTypes.push(thr.type);
          }
          ipItem.lastSeen = thr.timestamp;
          ipItem.riskScore = Math.max(ipItem.riskScore, thr.riskScore);
        } else {
          mockIpIntelligence.push({
            ip: thr.sourceIP,
            eventCount: thr.occurrences,
            threatTypes: [thr.type],
            firstSeen: thr.timestamp,
            lastSeen: thr.timestamp,
            riskScore: thr.riskScore,
            status: 'Active'
          });
        }
      });
    }

    return res.json({
      message: 'Analysis completed successfully',
      filename,
      results: analysisResults,
      eventsParsed: logEvents
    });
  } catch (err) {
    return res.status(500).json({ message: 'Log analysis failed: ' + err.message });
  }
}

export async function getLogs(req, res) {
  try {
    if (isDbConnected()) {
      const logs = await Log.find().sort({ timestamp: -1 }).limit(100);
      return res.json(logs);
    } else {
      return res.json(mockLogs);
    }
  } catch (err) {
    return res.status(500).json({ message: 'Failed to retrieve logs: ' + err.message });
  }
}
