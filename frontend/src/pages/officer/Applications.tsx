/**
 * Officer Applications Page - Compliance Review
 * KrishiTrace AI - Officer View
 */
import React from 'react';
import { useTranslation } from 'react-i18next';
import {
  ClipboardList,
  CheckCircle,
  AlertCircle,
  Clock,
  Download,
} from 'lucide-react';
import { Card } from '../../components/ui/card';
import { DataTable } from '../../components/shared/DataTable';
import { StatusBadge } from '../../components/shared/StatusBadge';
import { StatCard } from '../../components/shared/StatCard';
import { mockDataService } from '../../services/mockData';

export default function ApplicationsPage() {
  const { t } = useTranslation('common');
  const [filter, setFilter] = React.useState<'all' | 'pending' | 'verified' | 'rejected'>('all');

  // Get all applications
  const applications = mockDataService.getPesticideApplications();

  // Filter applications
  let filteredApps = applications;
  if (filter === 'pending') {
    filteredApps = applications.filter(a => !a.verified);
  } else if (filter === 'verified') {
    filteredApps = applications.filter(a => a.verified);
  } else if (filter === 'rejected') {
    filteredApps = applications.filter(a => a.complianceStatus === 'non-compliant');
  }

  const stats = {
    total: applications.length,
    pending: applications.filter(a => !a.verified).length,
    compliant: applications.filter(a => a.complianceStatus === 'compliant').length,
    nonCompliant: applications.filter(a => a.complianceStatus === 'non-compliant').length,
  };

  // Transform applications for data table
  const applicationsForTable = filteredApps.map(app => ({
    pesticide: app.pesticide.name,
    chemicalName: app.pesticide.chemicalName,
    applicationDate: app.applicationDate,
    amountApplied: app.amountApplied,
    complianceStatus: app.complianceStatus,
    verified: app.verified || false,
    pesticideAuthorized: app.pesticide.authorized,
    applicationId: app.id,
  }));

  return (
    <div className="space-y-6">
      <div className="flex justify-between items-center">
        <h1 className="text-2xl font-bold text-slate-900">{t('applications')}</h1>
        <div className="flex gap-2">
          <select
            value={filter}
            onChange={(e) => setFilter(e.target.value as any)}
            className="px-3 py-2 border border-slate-300 rounded-lg text-sm focus:ring-2 focus:ring-secondary"
          >
            <option value="all">All Applications</option>
            <option value="pending">Pending Review</option>
            <option value="verified">Verified</option>
            <option value="rejected">Non-Compliant</option>
          </select>
        </div>
      </div>

      {/* Stats Summary */}
      <div className="grid grid-cols-1 sm:grid-cols-4 gap-4">
        <StatCard
          icon={<ClipboardList size={20} />}
          title="Total Applications"
          value={stats.total.toString()}
        />
        <StatCard
          icon={<Clock size={20} />}
          title="Pending Review"
          value={stats.pending.toString()}
        />
        <StatCard
          icon={<CheckCircle size={20} />}
          title="Compliant"
          value={stats.compliant.toString()}
          bgColor="success"
        />
        <StatCard
          icon={<AlertCircle size={20} />}
          title="Non-Compliant"
          value={stats.nonCompliant.toString()}
          bgColor="danger"
        />
      </div>

      {/* Applications Table */}
      <Card className="p-6">
        <div className="flex justify-between items-center mb-4">
          <h3 className="text-lg font-semibold text-slate-900">Application List</h3>
          <button className="text-sm text-primary hover:underline flex items-center gap-1">
            <Download size={16} />
            Export Report
          </button>
        </div>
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
                key: 'chemicalName',
                header: 'Chemical Name',
                accessor: (row) => row.chemicalName,
              },
              {
                key: 'authorization',
                header: 'Authorized',
                render: (_value, row: any) => (
                  <StatusBadge
                    status={row.pesticideAuthorized ? 'verified' : 'pending'}
                    type="verification"
                  />
                ),
              },
              {
                key: 'applicationDate',
                header: 'Applied On',
                accessor: (row) => new Date(row.applicationDate).toLocaleDateString(),
              },
              {
                key: 'amountApplied',
                header: 'Amount (L)',
                accessor: (row) => row.amountApplied.toString(),
              },
              {
                key: 'complianceStatus',
                header: 'Compliance',
                render: (value) => <StatusBadge status={value as string} type="compliance" />,
              },
              {
                key: 'verified',
                header: 'Verified',
                render: (value) => (
                  <StatusBadge
                    status={value ? 'verified' : 'pending'}
                    type="verification"
                  />
                ),
              },
            ]}
            pageSize={10}
          />
        </div>
      </Card>

      {/* Action Panel */}
      <Card className="p-6">
        <h3 className="text-lg font-semibold text-slate-900 mb-4">Pending Actions</h3>
        {stats.pending > 0 ? (
          <div className="space-y-3">
            <p className="text-slate-600">
              {stats.pending} application(s) require your review. Click on an application to view details.
            </p>
            <button className="w-full sm:w-auto px-4 py-2 bg-primary text-white rounded-lg hover:bg-primary-dark transition-colors">
              Review All Pending Applications
            </button>
          </div>
        ) : (
          <div className="text-center py-4">
            <CheckCircle size={48} className="text-green-100 mx-auto mb-3" />
            <p className="text-slate-600">All applications have been reviewed.</p>
          </div>
        )}
      </Card>

      {/* Weekly Summary */}
      <Card className="p-6">
        <h3 className="text-lg font-semibold text-slate-900 mb-4">Weekly Compliance Summary</h3>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          <div className="bg-green-50 border border-green-200 rounded-lg p-4">
            <div className="flex items-center gap-3">
              <CheckCircle size={20} className="text-green-600" />
              <div>
                <p className="text-xs text-green-700">Compliant</p>
                <p className="text-xl font-bold text-green-900">
                  {stats.compliant} of {stats.total} applications
                </p>
              </div>
            </div>
          </div>

          <div className="bg-amber-50 border border-amber-200 rounded-lg p-4">
            <div className="flex items-center gap-3">
              <Clock size={20} className="text-amber-600" />
              <div>
                <p className="text-xs text-amber-700">Pending</p>
                <p className="text-xl font-bold text-amber-900">{stats.pending}</p>
              </div>
            </div>
          </div>

          <div className="bg-red-50 border border-red-200 rounded-lg p-4">
            <div className="flex items-center gap-3">
              <AlertCircle size={20} className="text-red-600" />
              <div>
                <p className="text-xs text-red-700">Violations</p>
                <p className="text-xl font-bold text-red-900">{stats.nonCompliant}</p>
              </div>
            </div>
          </div>
        </div>
      </Card>
  </div>
  );
}