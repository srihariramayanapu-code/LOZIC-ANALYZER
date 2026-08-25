import React from 'react';
import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import { AuthProvider, useAuth } from './context/AuthContext';
import { SecurityProvider } from './context/SecurityContext';
import { Layout } from './components/layout/Layout';

import { LoginPage } from './pages/LoginPage';
import { RegisterPage } from './pages/RegisterPage';
import { DashboardPage } from './pages/DashboardPage';
import { LogAnalyzerPage } from './pages/LogAnalyzerPage';
import { ThreatsPage } from './pages/ThreatsPage';
import { IncidentsPage } from './pages/IncidentsPage';
import { AssetsPage } from './pages/AssetsPage';
import { IpIntelligencePage } from './pages/IpIntelligencePage';
import { LiveMonitoringPage } from './pages/LiveMonitoringPage';
import { ReportsPage } from './pages/ReportsPage';
import { SettingsPage } from './pages/SettingsPage';

const ProtectedRoute: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const { isAuthenticated } = useAuth();
  if (!isAuthenticated) {
    return <Navigate to="/login" replace />;
  }
  return <>{children}</>;
};

export function App() {
  return (
    <AuthProvider>
      <SecurityProvider>
        <BrowserRouter>
          <Routes>
            <Route path="/login" element={<LoginPage />} />
            <Route path="/register" element={<RegisterPage />} />

            <Route
              path="/"
              element={
                <ProtectedRoute>
                  <Layout />
                </ProtectedRoute>
              }
            >
              <Route index element={<Navigate to="/dashboard" replace />} />
              <Route path="dashboard" element={<DashboardPage />} />
              <Route path="analyzer" element={<LogAnalyzerPage />} />
              <Route path="threats" element={<ThreatsPage />} />
              <Route path="incidents" element={<IncidentsPage />} />
              <Route path="assets" element={<AssetsPage />} />
              <Route path="ip-intel" element={<IpIntelligencePage />} />
              <Route path="live" element={<LiveMonitoringPage />} />
              <Route path="reports" element={<ReportsPage />} />
              <Route path="settings" element={<SettingsPage />} />
            </Route>

            <Route path="*" element={<Navigate to="/dashboard" replace />} />
          </Routes>
        </BrowserRouter>
      </SecurityProvider>
    </AuthProvider>
  );
}

export default App;
