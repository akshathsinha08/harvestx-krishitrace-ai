/**
 * Exporter Dashboard
 * QR verification, batch inspection, traceability report viewing, and export verification
 * KrishiTrace AI - Exporter View
 */
import { useTranslation } from 'react-i18next';
import {
  QrCode,
  PackageCheck,
  Shield,
  Download,
  BarChart3,
  History,
} from 'lucide-react';
import { Card } from '../../components/ui/card';
import { DataTable } from '../../components/shared/DataTable';
import { StatusBadge } from '../../components/shared/StatusBadge';
import { StatCard } from '../../components/shared/StatCard';
import { mockDataService } from '../../services/mockData';

export default function ExporterDashboard() {
  const { t } = useTranslation('common');
  const exporterId = 'user-4';

  const stats = mockDataService.getOfficerStats(exporterId);

  // Mock batches for export
  const batches = mockDataService.getBatches();
  const verifiedBatches = batches.filter(b => b.status === 'verified');
  const pendingBatches = batches.filter(b => b.status === 'created');

  // Transform batches for data table
  const batchesForTable = verifiedBatches.map(batch => ({
    id: batch.id,
    batchNumber: batch.batchNumber,
    cropName: (() => {
      const crop = mockDataService.getCrops().find(c => c.id === batch.cropId);
      return crop?.name || batch.cropId;
    })(),
    harvestDate: batch.harvestDate,
    quantity: batch.quantity,
    status: batch.status,
  }));

  return (
    <div className="space-y-6">
      {/* Header */}
      <div>
        <h1 className="text-2xl font-bold text-slate-900">{t('dashboard')}</h1>
        <p className="text-slate-600 mt-1">Verify batches, view traceability records, and download compliance reports.</p>
      </div>

      {/* Stats Overview */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        <StatCard
          icon={<PackageCheck size={20} />}
          title="Verified Batches"
          value={verifiedBatches.length.toString()}
          href="/exporter/verify"
        />
        <StatCard
          icon={<Shield size={20} />}
          title="Pending Verification"
          value={pendingBatches.length.toString()}
          href="/exporter/verify"
        />
        <StatCard
          icon={<BarChart3 size={20} />}
          title="This Month"
          value={stats.batchesApproved.toString()}
        />
        <StatCard
          icon={<Download size={20} />}
          title="Reports Downloaded"
          value="24"
        />
      </div>

      {/* Quick Actions */}
      <div>
        <h2 className="text-xl font-semibold text-slate-900 mb-4">Quick Actions</h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          <Card className="p-4">
            <div className="text-center">
              <div className="inline-flex items-center justify-center w-16 h-16 bg-secondary/10 rounded-full mb-3">
                <QrCode size={28} className="text-secondary" />
              </div>
              <h3 className="font-medium text-slate-900 mb-2">Batch Verification</h3>
              <p className="text-sm text-slate-500 mb-4">Scan QR codes or enter batch number</p>
              <button className="px-4 py-2 bg-primary text-white rounded-lg hover:bg-primary-dark transition-colors">
                Verify Batch
              </button>
            </div>
          </Card>

          <Card className="p-4">
            <div className="text-center">
              <div className="inline-flex items-center justify-center w-16 h-16 bg-secondary/10 rounded-full mb-3">
                <Shield size={28} className="text-secondary" />
              </div>
              <h3 className="font-medium text-slate-900 mb-2">Traceability Records</h3>
              <p className="text-sm text-slate-500 mb-4">View complete batch history</p>
              <button className="px-4 py-2 bg-secondary text-white rounded-lg hover:bg-secondary-dark transition-colors">
                View Records
              </button>
            </div>
          </Card>

          <Card className="p-4">
            <div className="text-center">
              <div className="inline-flex items-center justify-center w-16 h-16 bg-secondary/10 rounded-full mb-3">
                <Download size={28} className="text-secondary" />
              </div>
              <h3 className="font-medium text-slate-900 mb-2">Download Report</h3>
              <p className="text-sm text-slate-500 mb-4">Export PDF compliance certificates</p>
              <button className="px-4 py-2 border border-primary text-primary rounded-lg hover:bg-primary/5 transition-colors">
                Generate Report
              </button>
            </div>
          </Card>
        </div>
      </div>

      {/* Verified Batches */}
      <div>
        <div className="flex justify-between items-center mb-4">
          <h2 className="text-xl font-semibold text-slate-900">Verified Batches</h2>
          <button className="text-sm text-primary hover:underline flex items-center gap-1">
            <History size={16} />
            View All
          </button>
        </div>
        <Card className="p-6">
          <div className="overflow-x-auto">
            <DataTable
              data={batchesForTable}
              columns={[
                {
                  key: 'batchNumber',
                  header: 'Batch Number',
                  accessor: (row) => row.batchNumber,
                },
                {
                  key: 'cropName',
                  header: 'Crop',
                  accessor: (row) => row.cropName,
                },
                {
                  key: 'harvestDate',
                  header: 'Harvest Date',
                  accessor: (row) => new Date(row.harvestDate).toLocaleDateString(),
                },
                {
                  key: 'quantity',
                  header: 'Quantity (kg)',
                  accessor: (row) => row.quantity.toString(),
                },
                {
                  key: 'status',
                  header: 'Status',
                  render: (value) => <StatusBadge status={value as string} type="batch" />,
                },
              ]}
              pageSize={10}
              onRowClick={(row) => console.log('View batch details:', row.id)}
            />
          </div>
        </Card>
      </div>

      {/* Recent Verifications */}
      <div>
        <h2 className="text-xl font-semibold text-slate-900 mb-4">Recent Verifications</h2>
        <Card className="p-6">
          <div className="space-y-3">
            {verifiedBatches.slice(0, 5).map((batch) => (
              <div
                key={batch.id}
                className="flex items-center justify-between p-4 bg-slate-50 rounded-lg"
              >
                <div className="flex items-center gap-4">
                  <div className="p-2 bg-white rounded-full">
                    <QrCode size={20} className="text-secondary" />
                  </div>
                  <div>
                    <p className="font-medium text-slate-900">{batch.batchNumber}</p>
                    <p className="text-xs text-slate-500">
                      Harvested: {new Date(batch.harvestDate).toLocaleDateString()}
                    </p>
                  </div>
                </div>
                <div className="flex items-center gap-2">
                  <StatusBadge status={batch.status} type="batch" />
                  <button className="px-3 py-1 text-sm border border-slate-300 rounded hover:bg-slate-100">
                    <Download size={14} className="inline mr-1" />
                    Report
                  </button>
                </div>
              </div>
            ))}
          </div>
        </Card>
      </div>
    </div>
  );
}