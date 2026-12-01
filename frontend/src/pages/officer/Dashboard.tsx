/**
 * Officer Dashboard
 * Verification queue, farm verification, compliance inspection, and batch review
 * KrishiTrace AI - Officer View
 */
import { useTranslation } from 'react-i18next';
import {
  ClipboardCheck,
  Sprout,
  PackageCheck,
  AlertCircle,
  CheckCircle,
  Clock,
  FileText,
  BarChart3,
} from 'lucide-react';
import { Card } from '../../components/ui/card';
import { DataTable } from '../../components/shared/DataTable';
import { StatusBadge } from '../../components/shared/StatusBadge';
import { StatCard } from '../../components/shared/StatCard';
import { mockDataService } from '../../services/mockData';

export default function OfficerDashboard() {
  const { t } = useTranslation('common');

  const stats = mockDataService.getOfficerStats('user-2');

  // Mock verification queue
  const pendingVerifications = [
    {
      type: 'farm' as const,
      id: 'f1',
      name: 'Sunrise Organic Farms',
      submittedAt: '2 hours ago',
      items: 3,
    },
    {
      type: 'application' as const,
      id: 'app3',
      name: 'Diazinon Application - Field 2',
      submittedAt: '4 hours ago',
      items: 1,
    },
  ];

  // Transform applications for data table
  const applicationsForTable = mockDataService.getPesticideApplications().map(app => ({
    pesticide: app.pesticide.name,
    complianceStatus: app.complianceStatus,
    applicationDate: app.applicationDate,
    verified: app.verified || false,
    applicationId: app.id,
  }));

  return (
    <div className="space-y-6">
      {/* Header */}
      <div>
        <h1 className="text-2xl font-bold text-slate-900">{t('dashboard')}</h1>
        <p className="text-slate-600 mt-1">Review applications, verify farms, and monitor compliance.</p>
      </div>

      {/* Stats Overview */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        <StatCard
          icon={<Clock size={20} />}
          title="Pending Verifications"
          value={stats.pendingVerifications.toString()}
          href="/officer/verifications"
        />
        <StatCard
          icon={<Sprout size={20} />}
          title="Farms Verified"
          value={stats.farmsVerified.toString()}
        />
        <StatCard
          icon={<ClipboardCheck size={20} />}
          title="Applications Reviewed"
          value={stats.applicationsReviewed.toString()}
        />
        <StatCard
          icon={<PackageCheck size={20} />}
          title="Batches Approved"
          value={stats.batchesApproved.toString()}
        />
      </div>

      {/* Verification Queue */}
      <div>
        <h2 className="text-xl font-semibold text-slate-900 mb-4">Verification Queue</h2>
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
          <Card className="p-4">
            <h3 className="font-medium text-slate-900 mb-3">Items Requiring Attention</h3>
            {pendingVerifications.map((item, idx) => (
              <div
                key={idx}
                className="flex items-center justify-between p-3 bg-slate-50 rounded-lg mb-2 last:mb-0"
              >
                <div className="flex items-center gap-3">
                  {item.type === 'farm' ? <Sprout size={16} className="text-secondary" /> : <AlertCircle size={16} className="text-secondary" />}
                  <div>
                    <p className="font-medium text-slate-900">{item.name}</p>
                    <p className="text-xs text-slate-500">{item.type} • {item.items} item(s) • {item.submittedAt}</p>
                  </div>
                </div>
                <button className="px-3 py-1 text-sm bg-primary text-white rounded hover:bg-primary-dark transition-colors">
                  Review
                </button>
              </div>
            ))}
            {pendingVerifications.length === 0 && (
              <p className="text-slate-500 text-center py-4">No pending verifications</p>
            )}
          </Card>

          <Card className="p-4">
            <h3 className="font-medium text-slate-900 mb-3">Quick Actions</h3>
            <div className="grid grid-cols-2 gap-3">
              <button className="p-4 bg-white border border-slate-200 rounded-xl hover:shadow-sm text-left">
                <ClipboardCheck size={20} className="text-secondary mb-2" />
                <p className="text-sm font-medium">Verify Farm</p>
              </button>
              <button className="p-4 bg-white border border-slate-200 rounded-xl hover:shadow-sm text-left">
                <FileText size={20} className="text-secondary mb-2" />
                <p className="text-sm font-medium">Review Application</p>
              </button>
              <button className="p-4 bg-white border border-slate-200 rounded-xl hover:shadow-sm text-left">
                <PackageCheck size={20} className="text-secondary mb-2" />
                <p className="text-sm font-medium">Approve Batch</p>
              </button>
              <button className="p-4 bg-white border border-slate-200 rounded-xl hover:shadow-sm text-left">
                <BarChart3 size={20} className="text-secondary mb-2" />
                <p className="text-sm font-medium">View Reports</p>
              </button>
            </div>
          </Card>
        </div>
      </div>

      {/* Compliance Review */}
      <div>
        <h2 className="text-xl font-semibold text-slate-900 mb-4">Compliance Review</h2>
        <Card className="p-6">
          <div className="overflow-x-auto">
            <DataTable
              data={applicationsForTable}
              columns={[
                {
                  key: 'pesticide',
                  header: 'Pesticide',
                  accessor: (row) => row.pesticide,
                },
                {
                  key: 'complianceStatus',
                  header: 'Status',
                  render: (value) => <StatusBadge status={value as string} type="compliance" />,
                },
                {
                  key: 'applicationDate',
                  header: 'Applied On',
                  accessor: (row) => new Date(row.applicationDate).toLocaleDateString(),
                },
                {
                  key: 'verified',
                  header: 'Verified',
                  render: (value) => value ? <CheckCircle size={16} className="text-green-600" /> : <AlertCircle size={16} className="text-slate-400" />,
                },
              ]}
              pageSize={10}
              onRowClick={(row) => console.log('Review application:', row.applicationId)}
            />
          </div>
        </Card>
      </div>

      {/* Recent Activity */}
      <div>
        <h2 className="text-xl font-semibold text-slate-900 mb-4">Recent Activity</h2>
        <Card className="p-6">
          <div className="space-y-3">
            <div className="flex items-center gap-3 p-3 bg-slate-50 rounded-lg">
              <CheckCircle size={16} className="text-green-600" />
              <div>
                <p className="font-medium text-slate-900">Sunita Mohanty - Farm Verified</p>
                <p className="text-xs text-slate-500">Sunrise Organic Farms - 5.5 acres</p>
              </div>
              <span className="text-xs text-slate-400 ml-auto">2 hours ago</span>
            </div>
            <div className="flex items-center gap-3 p-3 bg-slate-50 rounded-lg">
              <AlertCircle size={16} className="text-amber-600" />
              <div>
                <p className="font-medium text-slate-900">Warning: Non-compliant Application</p>
                <p className="text-xs text-slate-500">Chlorpyrifos Application - Action Required</p>
              </div>
              <button className="text-xs text-primary underline">Review</button>
            </div>
          </div>
        </Card>
      </div>
    </div>
  );
}