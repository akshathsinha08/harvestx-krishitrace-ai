import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import { AuthProvider } from './contexts/AuthContext';
import DashboardLayout from './layouts/DashboardLayout';
import Login from './pages/Login';
import Unauthorized from './pages/Unauthorized';
import NotFound from './pages/NotFound';
import Verify from './pages/Verify';
import ProtectedRoute from './routes/ProtectedRoute';

// Dashboard content components
const AdminDashboard = () => (
  <div className="space-y-6">
    <h1 className="text-2xl font-bold text-slate-900">Admin Dashboard</h1>
    <p className="text-slate-600">Welcome to the Admin Panel. Manage users, farms, and view system reports.</p>
  </div>
);

const FarmerDashboard = () => (
  <div className="space-y-6">
    <h1 className="text-2xl font-bold text-slate-900">Farmer Dashboard</h1>
    <p className="text-slate-600">Manage your farms, crops, and pesticide applications.</p>
  </div>
);

const OfficerDashboard = () => (
  <div className="space-y-6">
    <h1 className="text-2xl font-bold text-slate-900">Officer Dashboard</h1>
    <p className="text-slate-600">Review applications, verify farms, and monitor compliance.</p>
  </div>
);

const ExporterDashboard = () => (
  <div className="space-y-6">
    <h1 className="text-2xl font-bold text-slate-900">Exporter Dashboard</h1>
    <p className="text-slate-600">Verify batches and download traceability reports.</p>
  </div>
);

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
            <Route path="farmers" element={<div className="p-8">Admin Farmers Management</div>} />
            <Route path="officers" element={<div className="p-8">Admin Officers Management</div>} />
            <Route path="reports" element={<div className="p-8">Reports Dashboard</div>} />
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
            <Route path="farmers" element={<div className="p-8">Officer Farmers Verification</div>} />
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
            <Route path="farms" element={<div className="p-8">Farmer Farms</div>} />
            <Route path="crops" element={<div className="p-8">Farmer Crops</div>} />
            <Route path="applications" element={<div className="p-8">Pesticide Applications</div>} />
            <Route path="harvest" element={<div className="p-8">Harvest Eligibility Checker</div>} />
            <Route path="batches" element={<div className="p-8">My Batches</div>} />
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

          {/* Default Dashboard Route */}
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