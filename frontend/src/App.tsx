import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import { AuthProvider } from './contexts/AuthContext';
import DashboardLayout from './layouts/DashboardLayout';
import Login from './pages/Login';
import Unauthorized from './pages/Unauthorized';
import NotFound from './pages/NotFound';
import Verify from './pages/Verify';
import ProtectedRoute from './routes/ProtectedRoute';
import AdminDashboard from './pages/admin/Dashboard';
import FarmerDashboard from './pages/farmer/Dashboard';
import OfficerDashboard from './pages/officer/Dashboard';
import FarmerFarms from './pages/farmer/Farms';
import FarmerCrops from './pages/farmer/Crops';
import FarmerApplications from './pages/farmer/Applications';
import FarmerHarvest from './pages/farmer/Harvest';
import FarmerBatches from './pages/farmer/Batches';
import OfficerFarmers from './pages/officer/Farmers';
import OfficerApplications from './pages/officer/Applications';
import OfficerHarvest from './pages/officer/Harvest';
import OfficerBatches from './pages/officer/Batches';
import ExporterDashboard from './pages/exporter/Dashboard';

function App() {
  return (
    <Router>
      <AuthProvider>
        <Routes>
          {/* Public Routes */}
          <Route path="/login" element={<Login />} />
          <Route path="/register" element={<Login />} />

          {/* Verification Route (Public, no auth required) */}
          <Route path="/verify/:token" element={<Verify />} />

          {/* Unauthorized Route */}
          <Route path="/unauthorized" element={<Unauthorized />} />

          {/* Dashboard Routes - Protected with role-based access */}
          {/* Admin Routes */}
          <Route
            path="/admin"
            element={
              <ProtectedRoute allowedRoles={['ADMIN']}>
                <DashboardLayout />
              </ProtectedRoute>
            }
          >
            <Route index element={<AdminDashboard />} />
            <Route path="farmers" element={<div className="p-8"><h2>Admin Farmers Management</h2></div>} />
            <Route path="officers" element={<div className="p-8"><h2>Admin Officers Management</h2></div>} />
            <Route path="reports" element={<div className="p-8"><h2>Reports Dashboard</h2></div>} />
          </Route>

          {/* Officer Routes */}
          <Route
            path="/officer"
            element={
              <ProtectedRoute allowedRoles={['OFFICER']}>
                <DashboardLayout />
              </ProtectedRoute>
            }
          >
            <Route index element={<OfficerDashboard />} />
            <Route path="farmers" element={<OfficerFarmers />} />
            <Route path="applications" element={<OfficerApplications />} />
            <Route path="harvest" element={<OfficerHarvest />} />
            <Route path="batches" element={<OfficerBatches />} />
          </Route>

          {/* Farmer Routes */}
          <Route
            path="/farmer"
            element={
              <ProtectedRoute allowedRoles={['FARMER']}>
                <DashboardLayout />
              </ProtectedRoute>
            }
          >
            <Route index element={<FarmerDashboard />} />
            <Route path="farms" element={<FarmerFarms />} />
            <Route path="crops" element={<FarmerCrops />} />
            <Route path="applications" element={<FarmerApplications />} />
            <Route path="harvest" element={<FarmerHarvest />} />
            <Route path="batches" element={<FarmerBatches />} />
          </Route>

          {/* Exporter Routes */}
          <Route
            path="/exporter"
            element={
              <ProtectedRoute allowedRoles={['EXPORTER']}>
                <DashboardLayout />
              </ProtectedRoute>
            }
          >
            <Route index element={<ExporterDashboard />} />
            <Route path="verify" element={<div className="p-8">Batch Verification</div>} />
          </Route>

          {/* Traceability Report - needs exporter access */}
          <Route
            path="/traceability/reports/:batchId"
            element={
              <ProtectedRoute allowedRoles={['EXPORTER']}>
                <div className="min-h-screen bg-background-cream">
                  <div className="max-w-4xl mx-auto p-8">
                    <h1 className="text-2xl font-bold text-slate-900 mb-4">Traceability Report</h1>
                    <p className="text-slate-600">Batch: <span className="font-mono">{window.location.pathname.split('/').pop()}</span></p>
                  </div>
                </div>
              </ProtectedRoute>
            }
          />

          {/* Default Dashboard Route - redirects to role-specific dashboard */}
          <Route
            path="/dashboard"
            element={
              <ProtectedRoute allowedRoles={['ADMIN', 'OFFICER', 'FARMER', 'EXPORTER']}>
                <DashboardLayout />
              </ProtectedRoute>
            }
          />

          {/* Settings */}
          <Route
            path="/dashboard/settings"
            element={
              <ProtectedRoute allowedRoles={['ADMIN', 'FARMER', 'OFFICER', 'EXPORTER']}>
                <DashboardLayout />
              </ProtectedRoute>
            }
          />

          {/* Catch-all routes */}
          <Route path="/unauthorized" element={<Unauthorized />} />
          <Route path="*" element={<NotFound />} />

          {/* Default route */}
          <Route path="/" element={<Login />} />
        </Routes>
      </AuthProvider>
    </Router>
  );
}

export default App;