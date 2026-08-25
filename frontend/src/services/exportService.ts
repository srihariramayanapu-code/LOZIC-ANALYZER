export function exportToCSV(filename: string, rows: object[]) {
  if (!rows || !rows.length) return;
  const separator = ',';
  const keys = Object.keys(rows[0]);

  const csvContent =
    keys.join(separator) +
    '\n' +
    rows
      .map(row => {
        return keys
          .map(k => {
            let cell = (row as any)[k] === null || (row as any)[k] === undefined ? '' : (row as any)[k];
            cell = typeof cell === 'object' ? JSON.stringify(cell).replace(/"/g, '""') : cell.toString().replace(/"/g, '""');
            if (cell.search(/("|,|\n)/g) >= 0) {
              cell = `"${cell}"`;
            }
            return cell;
          })
          .join(separator);
      })
      .join('\n');

  const blob = new Blob([csvContent], { type: 'text/csv;charset=utf-8;' });
  const link = document.createElement('a');
  if (link.download !== undefined) {
    const url = URL.createObjectURL(blob);
    link.setAttribute('href', url);
    link.setAttribute('download', filename);
    link.style.visibility = 'hidden';
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  }
}

export function printSecurityReport(reportData: any) {
  const printWindow = window.open('', '_blank', 'width=900,height=700');
  if (!printWindow) return;

  const html = `
    <!DOCTYPE html>
    <html>
    <head>
      <title>${reportData.title || 'Industrial Cybersecurity Security Report'}</title>
      <style>
        body { font-family: 'Segoe UI', Tahoma, Geneva, Verdana, sans-serif; padding: 30px; color: #1e293b; background: #fff; }
        h1 { color: #0f172a; border-bottom: 2px solid #06b6d4; padding-bottom: 8px; margin-bottom: 5px; }
        .meta { color: #64748b; font-size: 13px; margin-bottom: 25px; }
        .grid { display: grid; grid-template-columns: repeat(4, 1fr); gap: 15px; margin-bottom: 30px; }
        .card { background: #f8fafc; border: 1px solid #e2e8f0; border-radius: 8px; padding: 15px; text-align: center; }
        .card .val { font-size: 24px; font-weight: bold; color: #0f172a; }
        .card .lbl { font-size: 12px; color: #64748b; margin-top: 4px; }
        table { width: 100%; border-collapse: collapse; margin-top: 15px; font-size: 13px; }
        th, td { border: 1px solid #cbd5e1; padding: 8px 12px; text-align: left; }
        th { background: #f1f5f9; font-weight: 600; }
        .badge { padding: 3px 8px; border-radius: 4px; font-weight: bold; font-size: 11px; }
        .critical { background: #fee2e2; color: #991b1b; }
        .high { background: #ffedd5; color: #9a3412; }
        ul { padding-left: 20px; line-height: 1.6; }
      </style>
    </head>
    <body>
      <h1>${reportData.title || 'Industrial Cybersecurity Log Assessment Report'}</h1>
      <div class="meta">
        <strong>Report ID:</strong> ${reportData.reportId || 'REP-2026-001'} | 
        <strong>Generated:</strong> ${new Date(reportData.generatedAt || Date.now()).toLocaleString()} | 
        <strong>Timeframe:</strong> ${reportData.timeframe || 'Last 24 Hours'}
      </div>

      <div class="grid">
        <div class="card"><div class="val">${reportData.summary?.totalLogsParsed || 1540}</div><div class="lbl">Logs Analyzed</div></div>
        <div class="card"><div class="val" style="color:#ef4444">${reportData.summary?.totalThreatsDetected || 6}</div><div class="lbl">Threats Detected</div></div>
        <div class="card"><div class="val" style="color:#dc2626">${reportData.summary?.criticalThreats || 3}</div><div class="lbl">Critical Threats</div></div>
        <div class="card"><div class="val" style="color:#f59e0b">${reportData.summary?.overallRiskScore || 78}/100</div><div class="lbl">Risk Score</div></div>
      </div>

      <h2>Top Malicious IP Addresses</h2>
      <table>
        <thead>
          <tr><th>Source IP</th><th>Events</th><th>Threat Vectors</th><th>Risk Score</th><th>Status</th></tr>
        </thead>
        <tbody>
          ${(reportData.topMaliciousIps || []).map((ip: any) => `
            <tr>
              <td><strong>${ip.ip}</strong></td>
              <td>${ip.eventCount}</td>
              <td>${(ip.threatTypes || []).join(', ')}</td>
              <td><span class="badge ${ip.riskScore >= 90 ? 'critical' : 'high'}">${ip.riskScore}/100</span></td>
              <td>${ip.status}</td>
            </tr>
          `).join('')}
        </tbody>
      </table>

      <h2 style="margin-top:25px;">Recommended Security Mitigations</h2>
      <ul>
        ${(reportData.recommendedActions || []).map((act: string) => `<li>${act}</li>`).join('')}
      </ul>

      <script>
        window.onload = function() { window.print(); }
      </script>
    </body>
    </html>
  `;

  printWindow.document.write(html);
  printWindow.document.close();
}
