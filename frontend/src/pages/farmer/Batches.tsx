/**
 * Farmer Batches Page - Batch Management
 * KrishiTrace AI - Farmer View
 */
import React from 'react';
import { useTranslation } from 'react-i18next';
import { PackageCheck, Download, Eye, Clock, CheckCircle } from 'lucide-react';
import { Card } from '../../components/ui/card';
import { Button } from '../../components/common';
import { StatusBadge } from '../../components/shared/StatusBadge';
import { mockDataService } from '../../services/mockData';

export default function BatchesPage() {
  const { t } = useTranslation('common');
  const [filter, setFilter] = React.useState<'all' | 'verified' | 'created'>('all');

  // Get all batches
  let batches = mockDataService.getBatches();

  // Filter by status
  if (filter !== 'all') {
    batches = batches.filter(b => b.status === filter);
  }

  return (
    <div className="space-y-6">
      <div className="flex justify-between items-center">
        <h1 className="text-2xl font-bold text-slate-900">{t('batches')}</h1>
        <div className="flex gap-2">
          <Button
            variant="secondary"
            onClick={() => setFilter('all')}
            className={filter === 'all' ? 'bg-secondary' : 'bg-white'}
          >
            All
          </Button>
          <Button
            variant="secondary"
            onClick={() => setFilter('created')}
            className={filter === 'created' ? 'bg-secondary' : 'bg-white'}
          >
            Created
          </Button>
          <Button
            variant="secondary"
            onClick={() => setFilter('verified')}
            className={filter === 'verified' ? 'bg-secondary' : 'bg-white'}
          >
            Verified
          </Button>
        </div>
      </div>

      {/* Stats Summary */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
        <div className="bg-white rounded-xl shadow-sm p-4 border">
          <div className="flex items-center gap-3">
            <div className="p-2 bg-secondary/10 rounded-full text-secondary">
              <PackageCheck size={24} />
            </div>
            <div>
              <p className="text-xs text-slate-500">Total Batches</p>
              <p className="text-xl font-bold text-slate-900">{batches.length}</p>
            </div>
          </div>
        </div>
        <div className="bg-white rounded-xl shadow-sm p-4 border">
          <div className="flex items-center gap-3">
            <div className="p-2 bg-amber-100 rounded-full text-amber-600">
              <Clock size={24} />
            </div>
            <div>
              <p className="text-xs text-slate-500">Pending</p>
              <p className="text-xl font-bold text-slate-900">
                {batches.filter(b => b.status === 'created').length}
              </p>
            </div>
          </div>
        </div>
        <div className="bg-white rounded-xl shadow-sm p-4 border">
          <div className="flex items-center gap-3">
            <div className="p-2 bg-green-100 rounded-full text-green-600">
              <CheckCircle size={24} />
            </div>
            <div>
              <p className="text-xs text-slate-500">Verified</p>
              <p className="text-xl font-bold text-slate-900">
                {batches.filter(b => b.status === 'verified').length}
              </p>
            </div>
          </div>
        </div>
      </div>

      {/* Batches Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
        {batches.map(batch => (
          <BatchCard key={batch.id} batch={batch} />
        ))}
      </div>
    </div>
  );
}

function BatchCard({ batch }: { batch: import('../../types').Batch }) {
  return (
    <Card className="p-4">
      <div className="space-y-3">
        <div className="flex justify-between items-start">
          <div>
            <h3 className="font-semibold text-slate-900">{batch.batchNumber}</h3>
            <p className="text-sm text-slate-500">Quantity: {batch.quantity} kg</p>
            <p className="text-xs text-slate-500 mt-1">
              Harvested: {new Date(batch.harvestDate).toLocaleDateString()}
            </p>
          </div>
          <StatusBadge status={batch.status} type="batch" />
        </div>
        <div className="bg-slate-50 rounded-lg p-3">
          <p className="text-xs text-slate-600 mb-1">Trace Events</p>
          <p className="text-sm text-slate-500">{batch.traceabilityEvents.length} events recorded</p>
          <p className="text-xs text-slate-500 mt-1 font-mono">{batch.qrCode}</p>
        </div>
        <div className="flex gap-2">
          <button className="flex-1 flex items-center justify-center gap-2 p-2 bg-secondary/10 text-secondary rounded-lg hover:bg-secondary/20 transition-colors">
            <Eye size={16} />
            <span className="text-sm">View</span>
          </button>
          <button className="flex-1 flex items-center justify-center gap-2 p-2 bg-primary/10 text-primary rounded-lg hover:bg-primary/20 transition-colors">
            <Download size={16} />
            <span className="text-sm">Download</span>
          </button>
        </div>
      </div>
    </Card>
  );
}