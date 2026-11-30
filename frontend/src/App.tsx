import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import { AuthProvider } from './contexts/AuthContext';
import DashboardLayout from './layouts/DashboardLayout';
import Login from './pages/Login';

// Placeholder Page Components
const AdminDashboard = () => <div className="p-8">Admin Dashboard</div>;
const FarmerDashboard = () => <div className="p-8">Farmer Dashboard</div>;
const OfficerDashboard = () => <div className="p-8">Officer Dashboard</div>;
const ReportsPage = () => <div className="p-8">Reports</div>;

const App = () => {
  return (
    <AuthProvider>
      <Router>
        <Routes>
          <Route path="/login" element={<Login />} />
          
          {/* Admin Routes */}
          <Route path="/admin" element={<DashboardLayout><AdminDashboard /></DashboardLayout>} />
          <Route path="/admin/farmers" element={<DashboardLayout><div className="p-8">Admin Farmers</div></DashboardLayout>} />
          <Route path="/admin/officers" element={<DashboardLayout><div className="p-8">Admin Officers</div></DashboardLayout>} />
          <Route path="/admin/reports" element={<DashboardLayout><ReportsPage /></DashboardLayout>} />
          
          {/* Officer Routes */}
          <Route path="/officer" element={<DashboardLayout><div className="p-8">Officer Dashboard</div></DashboardLayout>} />
          <Route path="/officer/farmers" element={<DashboardLayout><div className="p-8">Officer Farmers</div></DashboardLayout>} />
          <Route path="/officer/applications" element={<DashboardLayout><div className="p-8">Officer Applications</div></DashboardLayout>} />
          
          {/* Farmer Routes */}
          <Route path="/farmer" element={<DashboardLayout><FarmerDashboard /></DashboardLayout>} />
          <Route path="/farmer/farms" element={<DashboardLayout><div className="p-8">Farmer Farms</div></DashboardLayout>} />
          <Route path="/farmer/crops" element={<DashboardLayout><div className="p-8">Farmer Crops</div></DashboardLayout>} />
          <Route path="/farmer/applications" element={<DashboardLayout><div className="p-8">Farmer Applications</div></DashboardLayout>} />
          <Route path="/farmer/harvest" element={<DashboardLayout><div className="p-8">Farmer Harvest</div></DashboardLayout>} />
          <Route path="/farmer/batches" element={<DashboardLayout><div className="p-8">Farmer Batches</div></DashboardLayout>} />
          
          {/* Exporter Routes */}
          <Route path="/exporter" element={<DashboardLayout><div className="p-8">Exporter Dashboard</div></DashboardLayout>} />
          <Route path="/verify/:token" element={<div className="p-8">Verification Page</div>} />

          {/* Default Route */}
          <Route path="/" element={<Login />} />
        </Routes>
      </Router>
    </AuthProvider>
  );
};

export default App;
