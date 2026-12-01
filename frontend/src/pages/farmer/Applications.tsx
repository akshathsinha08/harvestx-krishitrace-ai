/**
 * Farmer Applications Page - Pesticide Application Management
 * KrishiTrace AI - Farmer View
 */
import React from 'react';
import { useTranslation } from 'react-i18next';
import { ClipboardList, Plus, CheckCircle, Clock, AlertCircle } from 'lucide-react';
import { Card } from '../../components/ui/card';
import { Button } from '../../components/common';
import { StatusBadge } from '../../components/shared/StatusBadge';
import { DataTable } from '../../components/shared/DataTable';
import { mockDataService } from '../../services/mockData';

export default function ApplicationsPage() {
  const { t } = useTranslation('common');
  const [showAddApp, setShowAddApp] = React.useState(false);

  // Get all applications from farmer's crops
  const crops = mockDataService.getFarmsByFarmer('user-1').flatMap(f => f.crops);
  const applications = crops.flatMap(c => c.pesticideApplications);

  // Get stats
  const compliantCount = applications.filter(a => a.complianceStatus === 'compliant').length;
  const pendingCount = applications.filter(a => !a.verified).length;

  // Transform applications for data table
  const applicationsForTable = applications.map(app => ({
    pesticide: app.pesticide.name,
    chemicalName: app.pesticide.chemicalName,
    applicationDate: app.applicationDate,
    amountApplied: app.amountApplied,
    complianceStatus: app.complianceStatus,
    verified: app.verified || false,
  }));

  return (
    <div className="space-y-6">
      <div className="flex justify-between items-center">
        <h1 className="text-2xl font-bold text-slate-900">{t('applications')}</h1>
        <Button variant="primary" onClick={() => setShowAddApp(true)}>
          <Plus size={20} className="mr-2" />
          New Application
        </Button>
      </div>

      {/* Stats Summary */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
        <SummaryCard
          icon={<ClipboardList size={20} />}
          title="Total Applications"
          value={applications.length.toString()}
        />
        <SummaryCard
          icon={<CheckCircle size={20} />}
          title="Compliant"
          value={compliantCount.toString()}
          bgColor="success"
        />
        <SummaryCard
          icon={<AlertCircle size={20} />}
          title="Pending Review"
          value={pendingCount.toString()}
          bgColor="warning"
        />
      </div>

      {/* Applications Table */}
      <Card className="p-6">
        <div className="flex justify-between items-center mb-4">
          <h3 className="text-lg font-semibold text-slate-900">Application History</h3>
          <button className="text-sm text-primary hover:underline">
            View All ({applications.length})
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
              key: 'chemicalName',
              header: 'Chemical',
              accessor: (row) => row.chemicalName,
            },
            {
              key: 'applicationDate',
              header: 'Applied On',
              accessor: (row) => new Date(row.applicationDate).toLocaleDateString(),
            },
            {
              key: 'amountApplied',
              header: 'Amount',
              accessor: (row) => `${row.amountApplied} L`,
            },
            {
              key: 'complianceStatus',
              header: 'Status',
              render: (value) => <StatusBadge status={value as string} type="compliance" />,
            },
            {
              key: 'verified',
              header: 'Verified',
              render: (value) => {
                const isVerified = value as boolean;
                return isVerified ? <CheckCircle size={16} className="text-green-600" /> : <Clock size={16} className="text-slate-400" />;
              },
            },
          ]}
          pageSize={10}
        />
      </Card>

      {/* Add Application Modal */}
      {showAddApp && (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50">
          <Card className="w-full max-w-lg mx-4 p-6">
            <h3 className="text-xl font-bold mb-4">Add New Pesticide Application</h3>
            <form className="space-y-4">
              <div>
                <label className="text-sm font-medium text-slate-700">Select Crop</label>
                <select className="w-full mt-1 px-3 py-2 border border-slate-300 rounded-lg focus:ring-2 focus:ring-secondary">
                  <option value="">Select crop...</option>
                  {crops.map(crop => (
                    <option key={crop.id} value={crop.id}>
                      {crop.name} - {crop.variety}
                    </option>
                  ))}
                </select>
              </div>
              <div>
                <label className="text-sm font-medium text-slate-700">Pesticide</label>
                <select className="w-full mt-1 px-3 py-2 border border-slate-300 rounded-lg focus:ring-2 focus:ring-secondary">
                  <option value="">Select pesticide...</option>
                  <option value="p1">Diazinon</option>
                  <option value="p2">Chlorpyrifos</option>
                  <option value="p3">Imidacloprid</option>
                  <option value="p4">Glyphosate</option>
                </select>
              </div>
              <div>
                <label className="text-sm font-medium text-slate-700">Amount Applied (liters)</label>
                <input
                  type="number"
                  step="0.1"
                  placeholder="e.g., 2.5"
                  className="w-full mt-1 px-3 py-2 border border-slate-300 rounded-lg focus:ring-2 focus:ring-secondary"
                />
              </div>
              <div>
                <label className="text-sm font-medium text-slate-700">Application Date</label>
                <input
                  type="date"
                  className="w-full mt-1 px-3 py-2 border border-slate-300 rounded-lg focus:ring-2 focus:ring-secondary"
                />
              </div>
              <div>
                <label className="text-sm font-medium text-slate-700">Method</label>
                <select className="w-full mt-1 px-3 py-2 border border-slate-300 rounded-lg focus:ring-2 focus:ring-secondary">
                  <option value="spray">Spray</option>
                  <option value="dust">Dust</option>
                  <option value="granular">Granular</option>
                </select>
              </div>
              <div className="flex gap-3 justify-end pt-2">
                <button
                  type="button"
                  className="px-4 py-2 text-sm text-slate-600 hover:bg-slate-100 rounded-lg"
                  onClick={() => setShowAddApp(false)}
                >
                  Cancel
                </button>
                <button type="submit" className="px-4 py-2 bg-primary text-white rounded-lg hover:bg-primary-dark">
                  Record Application
                </button>
              </div>
            </form>
          </Card>
        </div>
      )}
    </div>
  );
}

// Summary Card Component
interface SummaryCardProps {
  icon: React.ReactNode;
  title: string;
  value: string;
  bgColor?: 'success' | 'warning' | 'default';
}

function SummaryCard({ icon, title, value, bgColor = 'default' }: SummaryCardProps) {
  const bgColors = {
    success: 'bg-green-50',
    warning: 'bg-amber-50',
    default: 'bg-white',
  };

  return (
    <div className={`${bgColors[bgColor]} rounded-xl shadow-sm p-4 border`}>
      <div className="flex items-center gap-3">
        <div className={`p-2 ${bgColor === 'default' ? 'bg-secondary/10 text-secondary' : 'bg-white'}`}>
          {icon}
        </div>
        <div>
          <p className="text-xs text-slate-500">{title}</p>
          <p className="text-xl font-bold text-slate-900">{value}</p>
        </div>
      </div>
    </div>
  );
}