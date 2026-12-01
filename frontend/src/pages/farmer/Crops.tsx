/**
 * Farmer Crops Page - Crop Management
 * KrishiTrace AI - Farmer View
 */
import React from 'react';
import { useTranslation } from 'react-i18next';
import {
  Sprout,
  Calendar,
  Plus,
  AlertCircle,
  CheckCircle,
} from 'lucide-react';
import { Card } from '../../components/ui/card';
import { Button } from '../../components/common';
import { StatusBadge } from '../../components/shared/StatusBadge';
import { StatCard } from '../../components/shared/StatCard';
import { DataTable } from '../../components/shared/DataTable';
import { mockDataService } from '../../services/mockData';

export default function CropsPage() {
  const { t } = useTranslation('common');
  const [showAddCrop, setShowAddCrop] = React.useState(false);

  // Get all crops from farmer's farms
  const farms = mockDataService.getFarmsByFarmer('user-1');
  const crops = farms.flatMap(f => f.crops);

  // Get harvest eligibility for each crop
  const harvestStatus = crops.map(crop => ({
    ...crop,
    harvestEligibility: mockDataService.checkHarvestEligibility(crop.id),
  }));

  // Transform crops for data table
  const cropsForTable = harvestStatus.map(crop => ({
    name: crop.name,
    variety: crop.variety,
    status: crop.status,
    plantedDate: crop.plantedDate,
    expectedHarvestDate: crop.expectedHarvestDate,
    pesticideApplicationsCount: crop.pesticideApplications.length,
    harvestEligibilityStatus: crop.harvestEligibility.status,
    harvestEligibilityReason: crop.harvestEligibility.reason,
  }));

  return (
    <div className="space-y-6">
      <div className="flex justify-between items-center">
        <h1 className="text-2xl font-bold text-slate-900">{t('crops')}</h1>
        <Button variant="primary" onClick={() => setShowAddCrop(true)}>
          <Plus size={20} className="mr-2" />
          Add New Crop
        </Button>
      </div>

      {/* Stats Summary */}
      <div className="grid grid-cols-1 sm:grid-cols-4 gap-4">
        <StatCard
          icon={<Sprout size={20} />}
          title="Total Crops"
          value={crops.length.toString()}
        />
        <StatCard
          icon={<Calendar size={20} />}
          title="Planted"
          value={crops.filter(c => c.status === 'planted').length.toString()}
        />
        <StatCard
          icon={<CheckCircle size={20} />}
          title="Ready to Harvest"
          value={crops.filter(c => c.status === 'harvested').length.toString()}
        />
        <StatCard
          icon={<AlertCircle size={20} />}
          title="Pending ELIGIBILITY"
          value={harvestStatus.filter(c => c.harvestEligibility.status === 'ineligible').length.toString()}
        />
      </div>

      {/* Crops Table */}
      <Card className="p-6">
        <h3 className="text-lg font-semibold text-slate-900 mb-4">Crop List</h3>
        <div className="overflow-x-auto">
          <DataTable
            data={cropsForTable}
            columns={[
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
                key: 'status',
                header: 'Status',
                render: (value, row: any) => (
                  <div className="flex flex-col gap-1">
                    <StatusBadge status={value as string} type="harvest" />
                    {row.harvestEligibilityStatus !== 'eligible' && (
                      <span className="text-xs text-amber-600">
                        {row.harvestEligibilityReason || 'Not eligible'}
                      </span>
                    )}
                  </div>
                ),
              },
              {
                key: 'plantedDate',
                header: 'Planted',
                accessor: (row) => new Date(row.plantedDate).toLocaleDateString(),
              },
              {
                key: 'expectedHarvestDate',
                header: 'Expected',
                accessor: (row: any) => row.expectedHarvestDate
                  ? new Date(row.expectedHarvestDate).toLocaleDateString()
                  : '-',
              },
              {
                key: 'applications',
                header: 'Applications',
                accessor: (row) => `${row.pesticideApplicationsCount}`,
              },
            ]}
            pageSize={10}
          />
        </div>
      </Card>

      {/* Add Crop Modal */}
      {showAddCrop && (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50">
          <Card className="w-full max-w-md mx-4 p-6">
            <h3 className="text-xl font-bold mb-4">Add New Crop</h3>
            <form className="space-y-4">
              <div>
                <label className="text-sm font-medium text-slate-700">Crop Name</label>
                <input
                  type="text"
                  placeholder="e.g., Rice, Tomato"
                  className="w-full mt-1 px-3 py-2 border border-slate-300 rounded-lg focus:ring-2 focus:ring-secondary"
                />
              </div>
              <div>
                <label className="text-sm font-medium text-slate-700">Variety</label>
                <input
                  type="text"
                  placeholder="e.g., IR-64, Cherry"
                  className="w-full mt-1 px-3 py-2 border border-slate-300 rounded-lg focus:ring-2 focus:ring-secondary"
                />
              </div>
              <div>
                <label className="text-sm font-medium text-slate-700">Planted Date</label>
                <input
                  type="date"
                  className="w-full mt-1 px-3 py-2 border border-slate-300 rounded-lg focus:ring-2 focus:ring-secondary"
                />
              </div>
              <div>
                <label className="text-sm font-medium text-slate-700">Expected Harvest Date</label>
                <input
                  type="date"
                  className="w-full mt-1 px-3 py-2 border border-slate-300 rounded-lg focus:ring-2 focus:ring-secondary"
                />
              </div>
              <div className="flex gap-3 justify-end pt-2">
                <button
                  type="button"
                  className="px-4 py-2 text-sm text-slate-600 hover:bg-slate-100 rounded-lg"
                  onClick={() => setShowAddCrop(false)}
                >
                  Cancel
                </button>
                <button type="submit" className="px-4 py-2 bg-primary text-white rounded-lg hover:bg-primary-dark">
                  Add Crop
                </button>
              </div>
            </form>
          </Card>
        </div>
      )}
    </div>
  );
}