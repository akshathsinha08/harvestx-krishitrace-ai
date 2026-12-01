/**
 * Officer Harvest Page - Harvest Monitoring
 * KrishiTrace AI - Officer View
 */
import React from 'react';
import { useTranslation } from 'react-i18next';
import {
  Sprout,
  CheckCircle,
  AlertCircle,
  Clock,
  Search,
  Download,
} from 'lucide-react';
import { Card } from '../../components/ui/card';
import { DataTable } from '../../components/shared/DataTable';
import { StatusBadge } from '../../components/shared/StatusBadge';
import { StatCard } from '../../components/shared/StatCard';
import { Button } from '../../components/common';
import { mockDataService } from '../../services/mockData';

export default function HarvestPage() {
  const { t } = useTranslation('common');
  const [searchTerm, setSearchTerm] = React.useState('');
  const [filter, setFilter] = React.useState<'all' | 'eligible' | 'ineligible'>('all');

  // Get all crops and farms
  const allUsers = mockDataService.getUsersByRole('FARMER');
  const farms = mockDataService.getFarms();
  const crops = farms.flatMap(f => f.crops);

  // Map crops to their harvest eligibility
  const harvestStatus = crops.map(crop => {
    const farmer = allUsers.find(u => farms.some(f => f.farmerId === u.id && f.crops.some(c => c.id === crop.id)));
    const eligibility = mockDataService.checkHarvestEligibility(crop.id);

    return {
      ...crop,
      farmerName: farmer?.name || 'Unknown',
      farmId: farms.find(f => f.crops.some(c => c.id === crop.id))?.id || '',
      harvestEligibility: eligibility,
    };
  });

  // Filter data
  let filteredCrops = harvestStatus;
  if (searchTerm) {
    filteredCrops = filteredCrops.filter(c =>
      c.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
      c.farmerName.toLowerCase().includes(searchTerm.toLowerCase())
    );
  }
  if (filter === 'eligible') {
    filteredCrops = filteredCrops.filter(c => c.harvestEligibility.status === 'eligible');
  } else if (filter === 'ineligible') {
    filteredCrops = filteredCrops.filter(c => c.harvestEligibility.status !== 'eligible');
  }

  const stats = {
    total: harvestStatus.length,
    eligible: harvestStatus.filter(c => c.harvestEligibility.status === 'eligible').length,
    ineligible: harvestStatus.filter(c => c.harvestEligibility.status === 'ineligible').length,
    pending: harvestStatus.filter(c => c.harvestEligibility.status === 'pending_verification').length,
  };

  return (
    <div className="space-y-6">
      <div className="flex justify-between items-center">
        <h1 className="text-2xl font-bold text-slate-900">{t('harvest')}</h1>
        <div className="flex gap-2">
          <Button variant="secondary" size="sm">
            <Download size={16} className="mr-2" />
            Export Report
          </Button>
        </div>
      </div>

      {/* Stats Summary */}
      <div className="grid grid-cols-1 sm:grid-cols-4 gap-4">
        <StatCard
          icon={<Sprout size={20} />}
          title="Total Crops"
          value={stats.total.toString()}
        />
        <StatCard
          icon={<CheckCircle size={20} />}
          title="Eligible for Harvest"
          value={stats.eligible.toString()}
          bgColor="success"
        />
        <StatCard
          icon={<AlertCircle size={20} />}
          title="Non-Compliant"
          value={stats.ineligible.toString()}
          bgColor="danger"
        />
        <StatCard
          icon={<Clock size={20} />}
          title="Pending Review"
          value={stats.pending.toString()}
        />
      </div>

      {/* Search & Filters */}
      <div className="flex flex-col sm:flex-row gap-4">
        <div className="relative flex-1">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 size=4 text-slate-400" />
          <input
            type="text"
            placeholder="Search by crop or farmer..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="w-full pl-10 pr-4 py-2 border border-slate-300 rounded-lg focus:ring-2 focus:ring-secondary"
          />
        </div>
        <select
          value={filter}
          onChange={(e) => setFilter(e.target.value as any)}
          className="px-3 py-2 border border-slate-300 rounded-lg text-sm focus:ring-2 focus:ring-secondary"
        >
          <option value="all">All Crops</option>
          <option value="eligible">Eligible</option>
          <option value="ineligible">Non-Compliant</option>
        </select>
      </div>

      {/* Harvest Status Table */}
      <Card className="p-6">
        <h3 className="text-lg font-semibold text-slate-900 mb-4">Crop Harvest Status</h3>
        <div className="overflow-x-auto">
          <DataTable
            data={filteredCrops}
            columns={[
              {
                key: 'farmerName',
                header: 'Farmer',
                accessor: (row) => row.farmerName,
              },
              {
                key: 'name',
                header: 'Crop',
                accessor: (row) => row.name,
              },
              {
                key: 'variety',
                header: 'Variety',
                accessor: (row) => row.variety,
              },
              {
                key: 'harvestDate',
                header: 'Planted',
                accessor: (row) => new Date(row.plantedDate).toLocaleDateString(),
              },
              {
                key: 'applications',
                header: 'Applications',
                accessor: (row) => row.pesticideApplications.length.toString(),
              },
              {
                key: 'status',
                header: 'Status',
                render: (_value, row: any) => (
                  <StatusBadge status={row.harvestEligibility.status} type="harvest" />
                ),
              },
              {
                key: 'reason',
                header: 'Reason',
                render: (_value, row: any) => (
                  <span className="text-slate-500 text-sm">
                    {row.harvestEligibility.reason || 'N/A'}
                  </span>
                ),
              },
            ]}
            pageSize={10}
          />
        </div>
      </Card>

      {/* Action Items */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
        {/* Non-Compliant Crops */}
        <Card className="p-6">
          <h3 className="text-lg font-semibold text-slate-900 mb-4">Non-Compliant Crops</h3>
          {stats.ineligible > 0 ? (
            <div className="space-y-3">
              {filteredCrops.filter(c => c.harvestEligibility.status === 'ineligible').slice(0, 3).map(crop => (
                <div key={crop.id} className="border border-red-200 rounded-lg p-3 bg-red-50">
                  <div className="flex justify-between items-start mb-2">
                    <div>
                      <p className="font-medium text-red-900">{crop.name} ({crop.variety})</p>
                      <p className="text-sm text-red-700">Farmer: {crop.farmerName}</p>
                    </div>
                    <StatusBadge status="ineligible" type="harvest" />
                  </div>
                  <p className="text-xs text-red-700">
                    {crop.harvestEligibility.reason}
                  </p>
                </div>
              ))}
            </div>
          ) : (
            <div className="text-center py-4">
              <CheckCircle size={48} className="text-green-100 mx-auto mb-3" />
              <p className="text-slate-600">No non-compliant crops.</p>
            </div>
          )}
        </Card>

        {/* Eligible Crops */}
        <Card className="p-6">
          <h3 className="text-lg font-semibold text-slate-900 mb-4">Ready for Harvest</h3>
          {stats.eligible > 0 ? (
            <div className="space-y-3">
              {filteredCrops.filter(c => c.harvestEligibility.status === 'eligible').slice(0, 3).map(crop => (
                <div key={crop.id} className="border border-green-200 rounded-lg p-3 bg-green-50">
                  <div className="flex justify-between items-start mb-2">
                    <div>
                      <p className="font-medium text-green-900">{crop.name} ({crop.variety})</p>
                      <p className="text-sm text-green-700">Farmer: {crop.farmerName}</p>
                    </div>
                    <StatusBadge status="eligible" type="harvest" />
                  </div>
                  <p className="text-xs text-green-700">
                    All pre-harvest intervals have passed. Ready for harvest.
                  </p>
                </div>
              ))}
            </div>
          ) : (
            <div className="text-center py-4">
              <Clock size={48} className="text-slate-300 mx-auto mb-3" />
              <p className="text-slate-600">No eligible crops.</p>
            </div>
          )}
        </Card>
      </div>

      {/* PHI Violation Check */}
      <Card className="p-6 border-l-4 border-amber-500 bg-amber-50">
        <div className="flex items-start gap-4">
          <AlertCircle size={24} className="text-amber-600" />
          <div className="flex-1">
            <h3 className="text-lg font-semibold text-amber-900 mb-2">PHIs and MRLs</h3>
            <p className="text-amber-800 mb-3">
              Pre-Harvest Intervals (PHI) and Maximum Residue Limits (MRL) evaluations are based on
              Indian regulatory standards. Officers must verify laboratory test results before harvest approval.
            </p>
            <Button variant="secondary" size="sm">
              View Regulatory Guidelines
            </Button>
          </div>
        </div>
      </Card>
    </div>
  );
}