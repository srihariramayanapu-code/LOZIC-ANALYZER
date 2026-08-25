# Industrial Cybersecurity Log Analyzer

A production-grade, full-stack cybersecurity web application built for detecting, analyzing, visualizing, and responding to cybersecurity threats in industrial environments (SCADA systems, PLC networks, HMI operator panels, IoT gateways, industrial routers, databases, and enterprise workstations).

---

## Key Features & Core Capabilities

- **SOC Security Dashboard:** Overall Security Status Risk Indicator (`HIGH RISK`, `Risk Score: 78/100`), 8 key KPI metric cards, threat trend line, and **6 interactive Recharts visualizations** (Threats Over Time, Severity Distribution, Attack Type Distribution, Logs by Industrial Asset, Top Suspicious IPs, and Threat Detection Timeline).
- **Rule-Based Threat Detection Engine:** Detects 10+ industrial attack patterns:
  - **Brute Force Attacks:** 5+ failed authentication attempts from single IP.
  - **Port Scanning:** Sequential multi-port access attempts across TCP/UDP ports.
  - **PLC / SCADA Anomalies:** Unauthorized Modbus write operations (e.g., holding register `40001`), ladder logic overrides, S7Comm login failures.
  - **Malware & Suspicious Shell Execution:** Execution of offensive cradles (`cmd.exe`, `powershell`, `wget`, `curl`).
  - **Privilege Escalation:** Superuser role escalation attempts.
  - **SQL Injection:** SQL syntax metacharacter patterns (`' OR 1=1`, `UNION SELECT`).
  - **Command Injection:** Shell metacharacter injections.
  - **Denial of Service (DoS):** Request rates exceeding baseline thresholds.
- **Log Ingestion & Parsing:** Drag-and-drop log file upload supporting `.log`, `.txt`, `.csv`, `.json`, plus a 1-click **Sample Industrial Log Dataset** loader.
- **Stepped Analysis Progress Pipeline:** Visual 5-step animation (`Uploading → Parsing Syntax → Detecting Patterns → Calculating Risk → Analysis Complete`).
- **Threat Diagnostics Investigation Modal:** Detailed threat view featuring Threat ID, timestamp, Source/Dest IP & ports, protocol, target device, detection rule, raw log snippet, and automated mitigation recommendation.
- **Incident Response Management:** Incident Kanban/Card grid with statuses (`New`, `Investigating`, `Contained`, `Resolved`, `False Positive`), analyst assignment, and activity notes timeline.
- **Industrial Asset Monitoring:** Inventory of PLCs, SCADA servers, HMIs, routers, gateways, DB servers, and workstations with status badges (`Online`, `Offline`, `Warning`, `Compromised`).
- **IP Threat Intelligence:** Reputation table tracking suspicious IPs with 1-click **Block IP**, **Unblock IP**, and **Whitelist IP** firewall controls.
- **Real-Time Live Monitoring Console:** Live telemetry streaming feed with WebSocket integration, play/pause, speed controls, and CRITICAL alert glowing banners.
- **Security Reports & Exports:** Report builder with summary metrics, strategic roadmap, CSV dataset export, and printable HTML/PDF report generator.
- **Global Search:** Instant modal search across IPs, Threat IDs, Devices, Incidents, and Attack Types.

---

## Pre-Configured Demo Login Credentials

| Role | Email | Password | Permissions |
| --- | --- | --- | --- |
| **Admin** | `admin@industrialsec.com` | `Admin@123` | Full Read/Write, Incident Management, IP Blocking |
| **Security Analyst** | `analyst@industrialsec.com` | `Analyst@123` | Read/Write Incidents & Threats |
| **Viewer** | `viewer@industrialsec.com` | `Viewer@123` | Read-only Monitoring |

---

## Project Structure

```text
industrial-cybersecurity-log-analyzer/
├── frontend/
│   ├── src/
│   │   ├── components/
│   │   │   ├── common/ (SeverityBadge, RiskBadge, GlobalSearchModal, NotificationCenter)
│   │   │   ├── layout/ (Sidebar, TopNav, Layout)
│   │   │   └── threats/ (ThreatDetailModal)
│   │   ├── context/ (AuthContext, SecurityContext)
│   │   ├── pages/ (LoginPage, RegisterPage, DashboardPage, LogAnalyzerPage, ThreatsPage, IncidentsPage, AssetsPage, IpIntelligencePage, LiveMonitoringPage, ReportsPage, SettingsPage)
│   │   ├── services/ (api.ts, logParser.ts, exportService.ts)
│   │   └── types/ (index.ts)
│   ├── index.html
│   ├── package.json
│   └── tailwind.config.js
├── backend/
│   ├── config/ (db.js)
│   ├── controllers/ (authController.js, logController.js, threatController.js, incidentController.js, assetController.js, ipController.js, dashboardController.js, reportController.js)
│   ├── middleware/ (authMiddleware.js, roleMiddleware.js)
│   ├── models/ (User.js, Log.js, Threat.js, Incident.js, Asset.js, IpIntel.js)
│   ├── routes/ (authRoutes, logRoutes, threatRoutes, incidentRoutes, assetRoutes, ipRoutes, dashboardRoutes, reportRoutes)
│   ├── services/ (logParserService.js, threatDetectionEngine.js, riskScorer.js, mockStorage.js)
│   ├── .env
│   └── server.js
├── sample-data/
│   ├── industrial-logs.log
│   ├── industrial-logs.json
│   └── industrial-logs.csv
├── README.md
└── .env.example
```

---

## Setup & Local Installation

### Prerequisites
- Node.js (v18+)
- npm (v9+)
- MongoDB (Optional: The application includes a hybrid in-memory mock repository layer that seamlessly operates if MongoDB is not running locally).

### 1. Backend Setup
```bash
cd backend
npm install
npm start
```
*Backend runs on `http://localhost:5000` with WebSocket server on `ws://localhost:5000/ws/live-events`.*

### 2. Frontend Setup
```bash
cd frontend
npm install
npm run dev
```
*Frontend runs on `http://localhost:5173` (or Vite port).*

### 3. Testing Log Uploads
- Use the **Load Sample Industrial Dataset** button on the Log Analyzer page, or upload any file from `sample-data/` (`industrial-logs.log`, `industrial-logs.json`, `industrial-logs.csv`).
