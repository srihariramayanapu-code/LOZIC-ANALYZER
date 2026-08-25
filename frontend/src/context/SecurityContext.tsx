import React, { createContext, useContext, useState, useEffect } from 'react';
import type { ThreatItem, IncidentItem, AssetItem, IpIntelItem, DashboardStats, NotificationItem, AnalysisSummary } from '../types';
import { api } from '../services/api';
import { parseLogsClientSide } from '../services/logParser';

interface SecurityContextType {
  threats: ThreatItem[];
  incidents: IncidentItem[];
  assets: AssetItem[];
  ipIntel: IpIntelItem[];
  notifications: NotificationItem[];
  stats: DashboardStats | null;
  chartsData: any;
  loading: boolean;
  selectedThreat: ThreatItem | null;
  setSelectedThreat: (t: ThreatItem | null) => void;
  isSearchOpen: boolean;
  setIsSearchOpen: (open: boolean) => void;
  analyzeLogs: (file?: File, rawContent?: string, useSample?: boolean) => Promise<AnalysisSummary>;
  createIncident: (incident: Partial<IncidentItem> & { initialNote?: string }) => Promise<void>;
  updateIncidentStatus: (id: string, status: any, note?: string) => Promise<void>;
  blockIp: (ip: string) => Promise<void>;
  unblockIp: (ip: string) => Promise<void>;
  whitelistIp: (ip: string) => Promise<void>;
  refreshAll: () => Promise<void>;
  clearNotifications: () => void;
}

const SecurityContext = createContext<SecurityContextType | undefined>(undefined);

export const SecurityProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [threats, setThreats] = useState<ThreatItem[]>([]);
  const [incidents, setIncidents] = useState<IncidentItem[]>([]);
  const [assets, setAssets] = useState<AssetItem[]>([]);
  const [ipIntel, setIpIntel] = useState<IpIntelItem[]>([]);
  const [stats, setStats] = useState<DashboardStats | null>(null);
  const [chartsData, setChartsData] = useState<any>(null);
  const [selectedThreat, setSelectedThreat] = useState<ThreatItem | null>(null);
  const [isSearchOpen, setIsSearchOpen] = useState(false);
  const [loading, setLoading] = useState(false);
  const [notifications, setNotifications] = useState<NotificationItem[]>([
    {
      id: 'notif-1',
      title: 'CRITICAL Threat Detected',
      message: 'Unauthorized Modbus write on PLC-02 holding register 40001',
      severity: 'CRITICAL',
      timestamp: 'Just now',
      read: false
    },
    {
      id: 'notif-2',
      title: 'Brute Force Attack',
      message: '28 failed S7Comm authentication attempts from 192.168.1.105',
      severity: 'HIGH',
      timestamp: '5m ago',
      read: false
    },
    {
      id: 'notif-3',
      title: 'Port Scan Alert',
      message: 'Source IP 10.0.0.45 scanned ports 21, 22, 80, 502',
      severity: 'HIGH',
      timestamp: '12m ago',
      read: false
    }
  ]);

  const refreshAll = async () => {
    setLoading(true);
    try {
      const [dash, thrs, incs, asts, ips] = await Promise.all([
        api.getDashboardStats().catch(() => null),
        api.getThreats().catch(() => []),
        api.getIncidents().catch(() => []),
        api.getAssets().catch(() => []),
        api.getIpIntelligence().catch(() => [])
      ]);

      if (dash) {
        setStats(dash.statistics);
        setChartsData(dash.charts);
      }
      if (thrs.length) setThreats(thrs);
      if (incs.length) setIncidents(incs);
      if (asts.length) setAssets(asts);
      if (ips.length) setIpIntel(ips);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    refreshAll();
  }, []);

  const analyzeLogs = async (file?: File, rawContent?: string, useSample?: boolean): Promise<AnalysisSummary> => {
    setLoading(true);
    try {
      let resSummary: AnalysisSummary;
      try {
        const res = await api.analyzeLogs(file, rawContent, useSample);
        resSummary = res.results;
      } catch (e) {
        // Client-side fallback if backend API unavailable
        let contentToParse = rawContent || '';
        if (file) {
          contentToParse = await file.text();
        } else if (useSample) {
          contentToParse = `2026-08-25 14:20:31 INFO PLC-01 192.168.1.20 LOGIN_SUCCESS user=operator
2026-08-25 14:20:42 WARN PLC-04 192.168.1.105 LOGIN_FAILED user=admin
2026-08-25 14:20:45 ALERT PLC-04 192.168.1.105 LOGIN_FAILED user=admin
2026-08-25 14:21:03 ALERT SCADA-01 10.0.0.45 PORT_SCAN ports=21,22,23,80,443
2026-08-25 14:21:45 ALERT PLC-02 10.0.0.77 UNAUTHORIZED_WRITE register=40001`;
        }
        resSummary = parseLogsClientSide(contentToParse, file?.name || '').summary;
      }

      if (resSummary && resSummary.threats.length > 0) {
        setThreats(prev => [...resSummary.threats, ...prev]);
        const newNotif: NotificationItem = {
          id: `notif-${Date.now()}`,
          title: `Analysis Completed: ${resSummary.threatsDetected} Threat(s) Found`,
          message: `Max Risk Score: ${resSummary.riskScore}/100 (${resSummary.severity})`,
          severity: resSummary.severity,
          timestamp: 'Just now',
          read: false
        };
        setNotifications(prev => [newNotif, ...prev]);
      }

      await refreshAll();
      return resSummary;
    } finally {
      setLoading(false);
    }
  };

  const createIncident = async (incident: Partial<IncidentItem> & { initialNote?: string }) => {
    try {
      const created = await api.createIncident(incident).catch(() => {
        const fallbackInc: IncidentItem = {
          incidentId: `INC-${new Date().getFullYear()}-${Math.floor(100 + Math.random() * 900)}`,
          threatId: incident.threatId || 'N/A',
          title: incident.title || 'Security Incident',
          severity: incident.severity || 'HIGH',
          status: 'New',
          assignedTo: incident.assignedTo || 'Security Analyst',
          source: incident.source || '192.168.1.105',
          target: incident.target || 'PLC-04',
          notes: incident.initialNote ? [{ author: 'Analyst', text: incident.initialNote, time: new Date().toISOString() }] : [],
          createdAt: new Date().toISOString()
        };
        return fallbackInc;
      });

      setIncidents(prev => [created, ...prev]);
      setNotifications(prev => [
        {
          id: `notif-${Date.now()}`,
          title: `New Incident Created: ${created.incidentId}`,
          message: created.title,
          severity: created.severity,
          timestamp: 'Just now',
          read: false
        },
        ...prev
      ]);
    } catch (e) {
      console.error(e);
    }
  };

  const updateIncidentStatus = async (id: string, status: any, noteText?: string) => {
    try {
      await api.updateIncident(id, { status, noteText }).catch(() => null);
      setIncidents(prev =>
        prev.map(item => {
          if (item.incidentId === id) {
            const copy = { ...item, status };
            if (noteText) {
              copy.notes = [...copy.notes, { author: 'Analyst', text: noteText, time: new Date().toISOString() }];
            }
            return copy;
          }
          return item;
        })
      );
    } catch (e) {
      console.error(e);
    }
  };

  const blockIp = async (ip: string) => {
    try {
      await api.updateIpStatus(ip, 'Blocked').catch(() => null);
      setIpIntel(prev => prev.map(item => item.ip === ip ? { ...item, status: 'Blocked' } : item));
    } catch (e) {}
  };

  const unblockIp = async (ip: string) => {
    try {
      await api.updateIpStatus(ip, 'Active').catch(() => null);
      setIpIntel(prev => prev.map(item => item.ip === ip ? { ...item, status: 'Active' } : item));
    } catch (e) {}
  };

  const whitelistIp = async (ip: string) => {
    try {
      await api.updateIpStatus(ip, 'Whitelisted').catch(() => null);
      setIpIntel(prev => prev.map(item => item.ip === ip ? { ...item, status: 'Whitelisted' } : item));
    } catch (e) {}
  };

  const clearNotifications = () => {
    setNotifications([]);
  };

  return (
    <SecurityContext.Provider
      value={{
        threats,
        incidents,
        assets,
        ipIntel,
        notifications,
        stats,
        chartsData,
        loading,
        selectedThreat,
        setSelectedThreat,
        isSearchOpen,
        setIsSearchOpen,
        analyzeLogs,
        createIncident,
        updateIncidentStatus,
        blockIp,
        unblockIp,
        whitelistIp,
        refreshAll,
        clearNotifications
      }}
    >
      {children}
    </SecurityContext.Provider>
  );
};

export const useSecurity = () => {
  const ctx = useContext(SecurityContext);
  if (!ctx) throw new Error('useSecurity must be used within SecurityProvider');
  return ctx;
};
