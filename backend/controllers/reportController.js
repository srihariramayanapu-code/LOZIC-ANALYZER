import { mockThreats, mockIncidents, mockAssets, mockIpIntelligence } from '../services/mockStorage.js';

export async function generateReport(req, res) {
  try {
    const { timeframe = '24h', title = 'Industrial SOC Cybersecurity Assessment Report' } = req.body;

    const criticals = mockThreats.filter(t => t.severity === 'CRITICAL').length;
    const highs = mockThreats.filter(t => t.severity === 'HIGH').length;
    const mediums = mockThreats.filter(t => t.severity === 'MEDIUM').length;
    const lows = mockThreats.filter(t => t.severity === 'LOW').length;

    const reportData = {
      reportId: `REP-${Date.now().toString(36).toUpperCase()}`,
      generatedAt: new Date().toISOString(),
      title,
      timeframe,
      summary: {
        totalLogsParsed: 1540,
        totalThreatsDetected: mockThreats.length,
        criticalThreats: criticals,
        highThreats: highs,
        mediumThreats: mediums,
        lowThreats: lows,
        activeIncidentsCount: mockIncidents.filter(i => i.status !== 'Resolved').length,
        overallRiskScore: 78
      },
      topMaliciousIps: mockIpIntelligence.slice(0, 5),
      affectedAssets: mockAssets.filter(a => a.status !== 'Online' || a.riskLevel !== 'Safe'),
      recommendedActions: [
        'Enforce strict IP blocking on 10.0.0.45 and 10.0.0.77 across perimeter routers.',
        'Perform emergency ladder logic hash audit on PLC-02 and PLC-04.',
        'Rotate credentials for all SCADA operator panel accounts.',
        'Isolate Engineering Workstation 09 and run full offline malware scanner.'
      ]
    };

    return res.json(reportData);
  } catch (err) {
    return res.status(500).json({ message: 'Failed to generate report: ' + err.message });
  }
}
