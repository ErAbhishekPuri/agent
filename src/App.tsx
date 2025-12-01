import React, { useState } from 'react';
import { Login } from './components/auth/Login';
import { Signup } from './components/auth/Signup';
import { Dashboard } from './components/user/Dashboard';
import { Leads } from './components/user/Leads';
import { Campaigns } from './components/user/Campaigns';
import { ScriptBuilder } from './components/user/ScriptBuilder';
import { CallLogs } from './components/user/CallLogs';
import { Settings } from './components/user/Settings';
import { Billing } from './components/user/Billing';
import { AdminDashboard } from './components/admin/AdminDashboard';
import { TenantManagement } from './components/admin/TenantManagement';
import { UsageMonitoring } from './components/admin/UsageMonitoring';
import { AdminBilling } from './components/admin/AdminBilling';
import { SupportTickets } from './components/admin/SupportTickets';
import { SystemSettings } from './components/admin/SystemSettings';
import { DashboardLayout } from './components/layouts/DashboardLayout';
import { AdminLayout } from './components/layouts/AdminLayout';

type Page = 
  | 'login' 
  | 'signup' 
  | 'dashboard' 
  | 'leads' 
  | 'campaigns' 
  | 'scripts' 
  | 'calls' 
  | 'settings' 
  | 'billing'
  | 'admin-dashboard'
  | 'admin-tenants'
  | 'admin-usage'
  | 'admin-billing'
  | 'admin-support'
  | 'admin-settings';

export default function App() {
  const [currentPage, setCurrentPage] = useState<Page>('login');
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [isAdmin, setIsAdmin] = useState(false);

  const handleLogin = (asAdmin: boolean = false) => {
    setIsAuthenticated(true);
    setIsAdmin(asAdmin);
    setCurrentPage(asAdmin ? 'admin-dashboard' : 'dashboard');
  };

  const handleLogout = () => {
    setIsAuthenticated(false);
    setIsAdmin(false);
    setCurrentPage('login');
  };

  const navigateTo = (page: Page) => {
    setCurrentPage(page);
  };

  // Auth pages
  if (!isAuthenticated) {
    if (currentPage === 'signup') {
      return <Signup onNavigateToLogin={() => navigateTo('login')} onSignup={handleLogin} />;
    }
    return <Login onNavigateToSignup={() => navigateTo('signup')} onLogin={handleLogin} />;
  }

  // Render current page with layout
  const renderPage = () => {
    switch (currentPage) {
      case 'dashboard':
        return <Dashboard />;
      case 'leads':
        return <Leads />;
      case 'campaigns':
        return <Campaigns />;
      case 'scripts':
        return <ScriptBuilder />;
      case 'calls':
        return <CallLogs />;
      case 'settings':
        return <Settings />;
      case 'billing':
        return <Billing />;
      case 'admin-dashboard':
        return <AdminDashboard />;
      case 'admin-tenants':
        return <TenantManagement />;
      case 'admin-usage':
        return <UsageMonitoring />;
      case 'admin-billing':
        return <AdminBilling />;
      case 'admin-support':
        return <SupportTickets />;
      case 'admin-settings':
        return <SystemSettings />;
      default:
        return <Dashboard />;
    }
  };

  if (isAdmin) {
    return (
      <AdminLayout 
        currentPage={currentPage} 
        onNavigate={navigateTo} 
        onLogout={handleLogout}
      >
        {renderPage()}
      </AdminLayout>
    );
  }

  return (
    <DashboardLayout 
      currentPage={currentPage} 
      onNavigate={navigateTo} 
      onLogout={handleLogout}
    >
      {renderPage()}
    </DashboardLayout>
  );
}