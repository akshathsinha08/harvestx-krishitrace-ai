import React, { useState } from 'react';
import { Link, Outlet, useLocation } from 'react-router-dom';
import {
  LayoutDashboard,
  Users,
  Sprout,
  LogOut,
  Menu,
  BarChart3,
  ClipboardList,
  PackageCheck,
  QrCode,
  Settings
} from 'lucide-react';
import { useTranslation } from 'react-i18next';
import LanguageSwitcher from '../components/common/LanguageSwitcher';

interface NavItem {
  name: string;
  path: string;
  icon: React.ReactNode;
  roles: ('ADMIN' | 'OFFICER' | 'FARMER' | 'EXPORTER')[];
}

const DashboardLayout = () => {
  const [isSidebarOpen, setIsSidebarOpen] = useState(true);
  const location = useLocation();
  const { t } = useTranslation('common');

  const navItems: NavItem[] = [
    { name: t('dashboard'), path: '/dashboard', icon: <LayoutDashboard size={20} />, roles: ['ADMIN', 'OFFICER', 'FARMER', 'EXPORTER'] },
    { name: t('farmers'), path: '/dashboard/farmers', icon: <Users size={20} />, roles: ['ADMIN', 'OFFICER'] },
    { name: t('reports'), path: '/dashboard/reports', icon: <BarChart3 size={20} />, roles: ['ADMIN', 'OFFICER'] },
    { name: t('farms'), path: '/dashboard/farms', icon: <Sprout size={20} />, roles: ['FARMER', 'OFFICER'] },
    { name: t('applications'), path: '/dashboard/applications', icon: <ClipboardList size={20} />, roles: ['FARMER', 'OFFICER'] },
    { name: t('batches'), path: '/dashboard/batches', icon: <PackageCheck size={20} />, roles: ['FARMER', 'EXPORTER'] },
    { name: t('verify'), path: '/verify', icon: <QrCode size={20} />, roles: ['EXPORTER'] },
    { name: t('settings'), path: '/dashboard/settings', icon: <Settings size={20} />, roles: ['ADMIN', 'FARMER', 'OFFICER', 'EXPORTER'] },
  ];

  // For demonstration, default to FARMER role - in real app this would come from auth context
  const userRole: NavItem['roles'][0] = 'FARMER';

  const filteredNavItems = navItems.filter((item) => item.roles.includes(userRole));

  return (
    <div className="min-h-screen bg-background-cream text-slate-900">
      <div className="flex">
        {/* Desktop Sidebar */}
        <aside
          className={`${
            isSidebarOpen ? 'w-64' : 'w-20'
          } bg-primary text-white transition-all duration-300 fixed h-full border-r border-primary-dark shadow-lg z-50`}
        >
          <div className="p-6 flex justify-between items-center">
            {isSidebarOpen && <span className="font-bold text-xl">KrishiTrace</span>}
            <button
              onClick={() => setIsSidebarOpen(!isSidebarOpen)}
              className="p-1 hover:bg-white/10 rounded"
              aria-label="Toggle sidebar"
            >
              {isSidebarOpen ? '-' : '+'}
            </button>
          </div>

          <nav className="mt-4 px-3">
            {filteredNavItems.map((item) => (
              <Link
                key={item.path}
                to={item.path}
                className={`flex items-center gap-3 p-3 rounded-lg transition-colors ${
                  location.pathname === item.path
                    ? 'bg-secondary text-white'
                    : 'hover:bg-white/10'
                }`}
              >
                {item.icon}
                {isSidebarOpen && <span className="text-sm font-medium">{item.name}</span>}
              </Link>
            ))}
          </nav>
        </aside>

        {/* Mobile Bottom Nav */}
        <div className="lg:hidden fixed bottom-0 w-full bg-white border-t p-4 flex justify-around items-center text-slate-600 z-50">
          {filteredNavItems.slice(0, 4).map((item) => (
            <Link
              key={item.path}
              to={item.path}
              className={`flex flex-col items-center ${
                location.pathname === item.path ? 'text-primary' : 'text-slate-600'
              }`}
            >
              {item.icon}
              <span className="text-[10px]">{item.name}</span>
            </Link>
          ))}
        </div>
      </div>

      {/* Main Content Area */}
      <main className={`flex-1 transition-all duration-300 ${isSidebarOpen ? 'ml-64' : 'ml-20'} min-h-screen`}>
        <header className="h-16 bg-white border-b border-slate-200 px-4 md:px-8 flex items-center justify-between sticky top-0 z-40">
          <div className="flex items-center gap-2">
            <button
              onClick={() => setIsSidebarOpen(!isSidebarOpen)}
              className="p-2 hover:bg-slate-100 rounded-md lg:hidden"
              aria-label="Toggle sidebar"
            >
              <Menu size={20} />
            </button>
            <h1 className="font-bold text-slate-800">KrishiTrace AI</h1>
          </div>
          <div className="flex items-center gap-4">
            <LanguageSwitcher />
            <button className="text-sm font-medium text-slate-600 hover:text-primary">
              {t('profile')}
            </button>
            <button
              onClick={() => {
                // Handle logout
              }}
              className="bg-red-50 text-red-600 p-2 rounded-full hover:bg-red-100"
              aria-label="Logout"
            >
              <LogOut size={18} />
            </button>
          </div>
        </header>

        <div className="p-4 md:p-8">
          <Outlet />
        </div>
      </main>
    </div>
  );
};

export default DashboardLayout;