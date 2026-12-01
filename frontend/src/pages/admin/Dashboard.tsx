/**
 * Admin Dashboard - Overview Page
 * System-wide statistics, metrics, and management shortcuts
 * KrishiTrace AI - Administrator View
 */
import { useTranslation } from 'react-i18next';
import { BarChart3, Users, Sprout, PackageCheck, ClipboardList, AlertCircle, Download } from 'lucide-react';
import { Card } from '../../components/ui/card';
import { DataTable } from '../../components/shared/DataTable';
import { StatusBadge } from '../../components/shared/StatusBadge';
import { StatCard } from '../../components/shared/StatCard';
import { mockDataService } from '../../services/mockData';

export default function AdminDashboard() {
  const { t } = useTranslation('common');

  const stats = mockDataService.getSystemStats();

  // Mock data for recent activities
  const recentActivities = [
    { action: 'Farmer Registration', user: 'Rajesh Kumar', time: '2 hours ago' },
    { action: 'Farm Verification', user: 'Sunita Mohanty', time: '4 hours ago' },
    { action: 'Batch Created', user: 'Amitabh Sharma', time: '1 day ago' },
    { action: 'Compliance Review', user: 'Dr. Prakash Behera', time: '2 days ago' },
  ];

  // Mock data for recent batches
  const recentBatches = mockDataService.getBatches().slice(0, 5);

  // Transform applications for data table
  const applicationsForTable = mockDataService.getPesticideApplications().slice(0, 8).map(app => ({
    pesticide: app.pesticide.name,
    applicationDate: app.applicationDate,
    complianceStatus: app.complianceStatus,
  }));

  return (
    <div className="space-y-6">
      {/* Header */}
      <div>
        <h1 className="text-2xl font-bold text-slate-900">{t('dashboard')}</h1>
        <p className="text-slate-600 mt-1">Welcome to KrishiTrace AI Admin Portal. Manage your entire system from this central hub.</p>
      </div>

      {/* Stats Overview */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        <StatCard
          title="Total Farms"
          value={stats.totalFarms}
          icon={<Sprout size={24} />}
          change={12}
          changeType="increase"
        />
        <StatCard
          title="Total Farmers"
          value={stats.totalFarmers}
          icon={<Users size={24} />}
          change={5}
          changeType="increase"
        />
        <StatCard
          title="Total Batches"
          value={stats.totalBatches}
          icon={<PackageCheck size={24} />}
        />
        <StatCard
          title="Compliance Rate"
          value={`${stats.complianceRate}%`}
          icon={<BarChart3 size={24} />}
          change={3.2}
          changeType="increase"
        />
      </div>

      {/* Secondary Stats */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <StatCard
          title="Total Crops Harvested"
          value={stats.totalCrops}
          icon={<Sprout size={20} />}
        />
        <StatCard
          title="Total Applications"
          value={stats.totalApplications}
          icon={<ClipboardList size={20} />}
        />
        <StatCard
          title="Pending Verifications"
          value={stats.pendingVerifications}
          icon={<AlertCircle size={20} />}
          changeType="decrease"
        />
      </div>

      {/* Quick Actions */}
      <div>
        <h2 className="text-lg font-semibold text-slate-900 mb-4">Quick Actions</h2>
        <div className="grid grid-cols-1 md:grid-cols-4 gap-3">
          <button className="p-4 bg-white border border-slate-200 rounded-xl hover:shadow-sm transition-shadow text-left">
            <p className="text-xs text-slate-500 mb-1">{t('farms')}</p>
            <p className="font-medium text-slate-900">Manage Farms</p>
          </button>
          <button className="p-4 bg-white border border-slate-200 rounded-xl hover:shadow-sm transition-shadow text-left">
            <p className="text-xs text-slate-500 mb-1">{t('farmers')}</p>
            <p className="font-medium text-slate-900">Manage Users</p>
          </button>
          <button className="p-4 bg-white border border-slate-200 rounded-xl hover:shadow-sm transition-shadow text-left">
            <p className="text-xs text-slate-500 mb-1">Reports</p>
            <p className="font-medium text-slate-900">View Reports</p>
          </button>
          <button className="p-4 bg-white border border-slate-200 rounded-xl hover:shadow-sm transition-shadow text-left">
            <p className="text-xs text-slate-500 mb-1">Compliance</p>
            <p className="font-medium text-slate-900">Audit Logs</p>
          </button>
        </div>
      </div>

      {/* Recent Activity */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <Card className="p-6">
          <h3 className="text-lg font-semibold text-slate-900 mb-4">Recent Activity</h3>
          <div className="space-y-3">
            {recentActivities.map((activity, idx) => (
              <div key={idx} className="flex items-center justify-between p-3 bg-slate-50 rounded-lg">
                <div>
                  <p className="font-medium text-slate-900">{activity.action}</p>
                  <p className="text-xs text-slate-500">by {activity.user}</p>
                </div>
                <p className="text-xs text-slate-400">{activity.time}</p>
              </div>
            ))}
          </div>
        </Card>

        <Card className="p-6">
          <h3 className="text-lg font-semibold text-slate-900 mb-4">Recent Batches</h3>
          <div className="space-y-3">
            {recentBatches.map((batch) => (
              <div key={batch.id} className="flex items-center justify-between p-3 bg-slate-50 rounded-lg">
                <div className="flex-1">
                  <p className="font-medium text-slate-900">{batch.batchNumber}</p>
                  <p className="text-xs text-slate-500">Harvested: {new Date(batch.harvestDate).toLocaleDateString()}</p>
                </div>
                <StatusBadge status={batch.status} type="batch" />
              </div>
            ))}
          </div>
        </Card>
      </div>

      {/* Recent Applications Table */}
      <Card className="p-6">
        <div className="flex justify-between items-center mb-4">
          <h3 className="text-lg font-semibold text-slate-900">Recent Applications</h3>
          <button className="text-sm text-primary hover:underline flex items-center gap-1">
            <Download size={16} />
            Export
          </button>
        </div>
        <DataTable
          data={applicationsForTable}
          columns={[
            {
              key: 'pesticide',
              header: 'Pesticide',
              accessor: (row) => row.pesticide,
            },
            {
              key: 'applicationDate',
              header: 'Date Applied',
              accessor: (row) => new Date(row.applicationDate).toLocaleDateString(),
            },
            {
              key: 'complianceStatus',
              header: 'Status',
              render: (value) => <StatusBadge status={value as string} type="compliance" />,
            },
          ]}
          pageSize={8}
        />
      </Card>
    </div>
  );
}