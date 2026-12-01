/**
 * Officer Batches Page - Batch Verification
 * KrishiTrace AI - Officer View
 */
import React from 'react';
import { useTranslation } from 'react-i18next';
import {
  PackageCheck,
  QrCode,
  CheckCircle,
  AlertCircle,
  Clock,
  Download,
  Search,
  FileText,
} from 'lucide-react';
import { Card } from '../../components/ui/card';
import { DataTable } from '../../components/shared/DataTable';
import { StatusBadge } from '../../components/shared/StatusBadge';
import { StatCard } from '../../components/shared/StatCard';
import { Button } from '../../components/common';
import { mockDataService } from '../../services/mockData';

export default function BatchesPage() {
  const { t } = useTranslation('common');
  const [searchTerm, setSearchTerm] = React.useState('');
  const [filter, setFilter] = React.useState<'all' | 'verified' | 'created' | 'pending'>('all');

  // Get all batches
  let batches = mockDataService.getBatches();

  // Apply filter
  if (filter !== 'all') {
    batches = batches.filter(b => b.status === filter);
  }

  // Search filter
  if (searchTerm) {
    batches = batches.filter(b =>
      b.batchNumber.toLowerCase().includes(searchTerm.toLowerCase()) ||
      b.verificationToken.includes(searchTerm)
    );
  }

  const stats = {
    total: mockDataService.getBatches().length,
    verified: mockDataService.getBatches().filter(b => b.status === 'verified').length,
    created: mockDataService.getBatches().filter(b => b.status === 'created').length,
  };

  // Transform batches for data table
  const batchesForTable = batches.map(batch => ({
    batchNumber: batch.batchNumber,
    harvestDate: batch.harvestDate,
    quantity: batch.quantity,
    status: batch.status,
    traceEventsCount: batch.traceabilityEvents.length,
  }));

  return (
    <div className="space-y-6">
      <div className="flex justify-between items-center">
        <h1 className="text-2xl font-bold text-slate-900">{t('batches')}</h1>
        <div className="flex gap-2">
          <select
            value={filter}
            onChange={(e) => setFilter(e.target.value as any)}
            className="px-3 py-2 border border-slate-300 rounded-lg text-sm focus:ring-2 focus:ring-secondary"
          >
            <option value="all">All Batches</option>
            <option value="created">Pending Verification</option>
            <option value="verified">Verified</option>
          </select>
        </div>
      </div>

      {/* Stats Summary */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
        <StatCard
          icon={<PackageCheck size={24} />}
          title="Total Batches"
          value={stats.total.toString()}
        />
        <StatCard
          icon={<CheckCircle size={24} />}
          title="Pending Verification"
          value={stats.created.toString()}
          bgColor="warning"
        />
        <StatCard
          icon={<Download size={24} />}
          title="Verified & Ready"
          value={stats.verified.toString()}
          bgColor="success"
        />
      </div>

      {/* Search & Filters */}
      <div className="flex flex-col sm:flex-row gap-4">
        <div className="relative flex-1">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 size=4 text-slate-400" />
          <input
            type="text"
            placeholder="Search by batch number or QR token..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="w-full pl-10 pr-4 py-2 border border-slate-300 rounded-lg focus:ring-2 focus:ring-secondary"
          />
        </div>
      </div>

      {/* Batches Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
        {batches.length === 0 ? (
          <Card className="p-8 text-center">
            <PackageCheck size={64} className="text-slate-300 mx-auto mb-4" />
            <h3 className="font-medium text-slate-900 mb-2">No batches found</h3>
            <p className="text-slate-500 mb-4">
              {filter === 'all'
                ? 'Harvest eligible crops to create batches.'
                : `No ${filter} batches available.`}
            </p>
          </Card>
        ) : (
          batches.map(batch => (
            <BatchCard key={batch.id} batch={batch} />
          ))
        )}
      </div>

      {/* Batches Table */}
      <Card className="p-6">
        <h3 className="text-lg font-semibold text-slate-900 mb-4">Batch Details</h3>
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
                header: 'Verification Status',
                render: (value) => <StatusBadge status={value as string} type="batch" />,
              },
              {
                key: 'traceEvents',
                header: 'Traceability Events',
                accessor: (row) => row.traceEventsCount.toString(),
              },
            ]}
            pageSize={10}
          />
        </div>
      </Card>

      {/* Bulk Actions */}
      {stats.created > 0 && (
        <Card className="p-6">
          <h3 className="text-lg font-semibold text-slate-900 mb-4">Pending Verification Actions</h3>
          <div className="flex gap-4">
            <Button variant="primary" size="sm">
              <CheckCircle size={16} className="mr-2" />
              Approve All Pending
            </Button>
            <Button variant="secondary" size="sm">
              <AlertCircle size={16} className="mr-2" />
              Request Additional Review
            </Button>
            <Button variant="ghost" size="sm">
              <Download size={16} className="mr-2" />
              Download Pending List
            </Button>
          </div>
        </Card>
      )}
    </div>
  );
}

// Batch Card Component
interface BatchCardProps {
  batch: import('../../types').Batch;
}

function BatchCard({ batch }: BatchCardProps) {
  const handleVerify = () => {
    alert(`Verifying batch ${batch.batchNumber}\n\nToken: ${batch.verificationToken}`);
  };

  const downloadReport = () => {
    alert(`Downloading traceability report for batch ${batch.batchNumber}`);
  };

  return (
    <Card className="p-4">
      <div className="space-y-4">
        {/* Header */}
        <div className="flex justify-between items-start">
          <div className="flex-1">
            <h3 className="font-semibold text-slate-900">{batch.batchNumber}</h3>
            <p className="text-sm text-slate-500">
              Harvested: {new Date(batch.harvestDate).toLocaleDateString()}
            </p>
            {batch.cropName && (
              <p className="text-xs text-slate-400">Crop: {batch.cropName}</p>
            )}
          </div>
          <StatusBadge status={batch.status} type="batch" />
        </div>

        {/* QR Code for Verified Batches */}
        {batch.status === 'verified' && (
          <div className="bg-white rounded-lg p-4 text-center border border-slate-200">
            <div className="inline-block p-4 bg-slate-100 rounded-lg mb-3">
              <QrCode size={64} className="text-secondary" />
            </div>
            <p className="text-xs text-slate-500 mb-2">Verification QR Code</p>
            <div className="flex gap-2 justify-center">
              <Button variant="secondary" size="sm" onClick={downloadReport}>
                <Download size={16} className="mr-2" />
                Report
              </Button>
            </div>
          </div>
        )}

        {/* Details for Pending Batches */}
        {batch.status === 'created' && (
          <div className="bg-amber-50 border border-amber-200 rounded-lg p-3">
            <div className="flex items-center gap-2">
              <Clock size={14} className="text-amber-600" />
              <p className="text-sm text-amber-800">Pending officer verification</p>
            </div>
            <p className="text-xs text-amber-700 mt-1">
              Token: {batch.verificationToken}
            </p>
          </div>
        )}

        {/* Details */}
        <div className="grid grid-cols-2 gap-4 text-sm">
          <div>
            <p className="text-slate-500 mb-1">Quantity</p>
            <p className="font-medium text-slate-900">{batch.quantity} kg</p>
          </div>
          <div>
            <p className="text-slate-500 mb-1">Trace Events</p>
            <p className="font-medium text-slate-900">{batch.traceabilityEvents.length}</p>
          </div>
        </div>

        {/* Actions */}
        <div className="flex gap-2 pt-2 border-t border-slate-100">
          <button className="flex-1 flex items-center justify-center gap-2 p-2 bg-secondary/10 text-secondary rounded-lg hover:bg-secondary/20 transition-colors">
            <FileText size={16} />
            <span className="text-sm">Traceability</span>
          </button>
          {batch.status === 'created' ? (
            <button
              className="flex-1 flex items-center justify-center gap-2 p-2 bg-amber-100 text-amber-700 rounded-lg hover:bg-amber-200 transition-colors"
              onClick={handleVerify}
            >
              <CheckCircle size={16} />
              <span className="text-sm">Verify</span>
            </button>
          ) : (
            batch.status === 'verified' && (
              <button
                className="flex-1 flex items-center justify-center gap-2 p-2 bg-primary/10 text-primary rounded-lg hover:bg-primary/20 transition-colors"
                onClick={downloadReport}
              >
                <Download size={16} />
                <span className="text-sm">Report</span>
              </button>
            )
          )}
        </div>
      </div>
    </Card>
  );
}