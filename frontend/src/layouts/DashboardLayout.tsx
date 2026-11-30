import React, { useState } from 'react';
import { Link, Outlet, useLocation } from 'react-router-dom';
import { LayoutDashboard, Users, FileText, Sprout, ShieldCheck, LogOut, Menu, X } from 'lucide-react';

const DashboardLayout = () => {
  const [isSidebarOpen, setIsSidebarOpen] = useState(true);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const location = useLocation();

  const navItems = [
    { name: 'Dashboard', path: '/dashboard', icon: <LayoutDashboard size={20} /> },
    { name: 'Farmers', path: '/dashboard/farmers', icon: <Users size={20} /> },
    { name: 'Officers', path: '/dashboard/officers', icon: <ShieldCheck size={20} /> },
    { name: 'Reports', path: '/dashboard/reports', icon: <FileText size={20} /> },
    { name: 'Crops', path: '/dashboard/crops', icon: <Sprout size={20} /> },
  ];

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
            >
              {isSidebarOpen ? '-' : '+'}
            </button>
          </div>
          
          <nav className="mt-4 px-3">
            {navItems.map((item, index) => (
              <Link
                key={item.path}
                to={item.path}
                className={`flex items-center gap-3 p-3 rounded-lg transition-colors ${
                  location.pathname === item.path ? 'bg-secondary text-white' : 'hover:bg-white/10'
                }`}
              >
                {item.icon}
                {isSidebarOpen && <span className="text-sm font-medium">{item.name}</span>}
              </Link>
            ))}
          </nav>
        </aside>

        {/* Main Content Area */}
        <main className={`flex-1 transition-all duration-300 ${isSidebarOpen ? 'ml-64' : 'ml-20'} min-h-screen`}>
          <header className="h-16 bg-white border-b border-slate-200 px-8 flex items-center justify-between sticky top-0 z-40">
            <div className="flex items-center gap-2">
              <button 
                onClick={() => setIsSidebarOpen(!isSidebarOpen)}
                className="p-2 hover:bg-slate-100 rounded-md"
              >
                <Menu size={20} />
              </button>
              <span className="font-bold text-slate-800">Dashboard</span>
            </div>
            <div className="flex items-center gap-4">
              <button className="text-sm font-medium text-slate-600">Profile</button>
              <button className="bg-red-50 text-red-600 p-2 rounded-full hover:bg-red-100">
                <LogOut size={18} />
              </button>
            </div>
          </header>

          <div className="p-8">
            <Outlet />
          </div>
        </main>
      </div>

      {/* Mobile Nav Overlay */}
      <div className="lg:hidden fixed inset-0 bg-black/50 z-50" onClick={() => setIsMobileMenuOpen(false)} />
      
      <div className={`lg:hidden fixed bottom-0 w-full bg-white border-t p-4 flex justify-around items-center text-slate-600 z-50`}>
        <Link to="/dashboard" className="flex flex-col items-center"><LayoutDashboard size={20}/> <span className="text-[10px]">Home</span></Link>
        <Link to="/dashboard/farmers" className="flex flex-col items-center"><Users size={20}/> <span className="text-[10px]">Farmers</span></Link>
        <Link to="/dashboard/reports" className="flex flex-col items-center"><FileText size={20}/> <span className="text-[10px]">Reports</span></Link>
      </div>
    </div>
  );
};

export default DashboardLayout;
```
