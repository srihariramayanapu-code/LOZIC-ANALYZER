import type { User, ThreatItem, IncidentItem, AssetItem, IpIntelItem, DashboardStats, AnalysisSummary } from '../types';

const API_BASE_URL = 'http://localhost:5000/api';

function getAuthHeader(): Record<string, string> {
  const token = localStorage.getItem('industrial_sec_token');
  return token ? { Authorization: `Bearer ${token}` } : {};
}

export const api = {
  // Auth
  async login(email: string, password: string): Promise<{ token: string; user: User }> {
    try {
      const res = await fetch(`${API_BASE_URL}/auth/login`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ email, password })
      });
      const data = await res.json();
      if (!res.ok) throw new Error(data.message || 'Login failed');
      return data;
    } catch (err: any) {
      // Fallback for offline/demo testing
      if (email.toLowerCase() === 'admin@industrialsec.com' && password === 'Admin@123') {
        const dummyUser: User = {
          id: 'usr-admin-demo',
          name: 'Industrial Admin',
          email: 'admin@industrialsec.com',
          role: 'Admin'
        };
        return { token: 'demo-jwt-token-admin', user: dummyUser };
      }
      throw err;
    }
  },

  async register(name: string, email: string, password: string, role: string): Promise<{ token: string; user: User }> {
    const res = await fetch(`${API_BASE_URL}/auth/register`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ name, email, password, role })
    });
    const data = await res.json();
    if (!res.ok) throw new Error(data.message || 'Registration failed');
    return data;
  },

  // Logs & Threat Detection Analysis
  async analyzeLogs(file?: File, rawContent?: string, useSample?: boolean): Promise<{ results: AnalysisSummary }> {
    const headers = getAuthHeader();
    if (file) {
      const formData = new FormData();
      formData.append('logFile', file);
      const res = await fetch(`${API_BASE_URL}/logs/upload`, {
        method: 'POST',
        headers: headers as HeadersInit,
        body: formData
      });
      const data = await res.json();
      if (!res.ok) throw new Error(data.message || 'Analysis failed');
      return data;
    } else {
      const res = await fetch(`${API_BASE_URL}/logs/analyze`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', ...headers } as HeadersInit,
        body: JSON.stringify({ rawContent, useSample })
      });
      const data = await res.json();
      if (!res.ok) throw new Error(data.message || 'Analysis failed');
      return data;
    }
  },

  // Dashboard Stats
  async getDashboardStats(): Promise<{ statistics: DashboardStats; charts: any }> {
    const res = await fetch(`${API_BASE_URL}/dashboard/statistics`, {
      headers: getAuthHeader() as HeadersInit
    });
    const data = await res.json();
    if (!res.ok) throw new Error(data.message || 'Failed to fetch dashboard stats');
    return data;
  },

  // Threats
  async getThreats(): Promise<ThreatItem[]> {
    const res = await fetch(`${API_BASE_URL}/threats`, {
      headers: getAuthHeader() as HeadersInit
    });
    const data = await res.json();
    if (!res.ok) throw new Error(data.message || 'Failed to fetch threats');
    return data;
  },

  async updateThreatStatus(threatId: string, status: string): Promise<ThreatItem> {
    const res = await fetch(`${API_BASE_URL}/threats/${threatId}/status`, {
      method: 'PUT',
      headers: { 'Content-Type': 'application/json', ...getAuthHeader() } as HeadersInit,
      body: JSON.stringify({ status })
    });
    const data = await res.json();
    if (!res.ok) throw new Error(data.message || 'Failed to update threat');
    return data;
  },

  // Incidents
  async getIncidents(): Promise<IncidentItem[]> {
    const res = await fetch(`${API_BASE_URL}/incidents`, {
      headers: getAuthHeader() as HeadersInit
    });
    const data = await res.json();
    if (!res.ok) throw new Error(data.message || 'Failed to fetch incidents');
    return data;
  },

  async createIncident(incidentData: Partial<IncidentItem> & { initialNote?: string }): Promise<IncidentItem> {
    const res = await fetch(`${API_BASE_URL}/incidents`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json', ...getAuthHeader() } as HeadersInit,
      body: JSON.stringify(incidentData)
    });
    const data = await res.json();
    if (!res.ok) throw new Error(data.message || 'Failed to create incident');
    return data;
  },

  async updateIncident(incidentId: string, updates: any): Promise<IncidentItem> {
    const res = await fetch(`${API_BASE_URL}/incidents/${incidentId}`, {
      method: 'PUT',
      headers: { 'Content-Type': 'application/json', ...getAuthHeader() } as HeadersInit,
      body: JSON.stringify(updates)
    });
    const data = await res.json();
    if (!res.ok) throw new Error(data.message || 'Failed to update incident');
    return data;
  },

  // Industrial Assets
  async getAssets(): Promise<AssetItem[]> {
    const res = await fetch(`${API_BASE_URL}/assets`, {
      headers: getAuthHeader() as HeadersInit
    });
    const data = await res.json();
    if (!res.ok) throw new Error(data.message || 'Failed to fetch assets');
    return data;
  },

  // IP Threat Intelligence
  async getIpIntelligence(): Promise<IpIntelItem[]> {
    const res = await fetch(`${API_BASE_URL}/ip-intelligence`, {
      headers: getAuthHeader() as HeadersInit
    });
    const data = await res.json();
    if (!res.ok) throw new Error(data.message || 'Failed to fetch IP intelligence');
    return data;
  },

  async updateIpStatus(ip: string, status: string): Promise<IpIntelItem> {
    const res = await fetch(`${API_BASE_URL}/ip-intelligence/${ip}/status`, {
      method: 'PUT',
      headers: { 'Content-Type': 'application/json', ...getAuthHeader() } as HeadersInit,
      body: JSON.stringify({ status })
    });
    const data = await res.json();
    if (!res.ok) throw new Error(data.message || 'Failed to update IP status');
    return data;
  },

  // Reports
  async generateReport(timeframe = '24h'): Promise<any> {
    const res = await fetch(`${API_BASE_URL}/reports/generate`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json', ...getAuthHeader() } as HeadersInit,
      body: JSON.stringify({ timeframe })
    });
    const data = await res.json();
    if (!res.ok) throw new Error(data.message || 'Failed to generate report');
    return data;
  }
};
