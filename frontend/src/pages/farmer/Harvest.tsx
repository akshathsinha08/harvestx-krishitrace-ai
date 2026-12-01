/**
 * Farmer Harvest Page - Harvest Eligibility Checker
 * KrishiTrace AI - Farmer View
 */
import React from 'react';
import { useTranslation } from 'react-i18next';
import {
  Sprout,
  CheckCircle,
  Clock,
  AlertCircle,
  Calendar,
  RefreshCw,
  FileText,
} from 'lucide-react';
import { Card } from '../../components/ui/card';
import { Button } from '../../components/common';
import { StatusBadge } from '../../components/shared/StatusBadge';
import { mockDataService } from '../../services/mockData';

export default function HarvestPage() {
  const { t } = useTranslation('common');
  const [refreshing, setRefreshing] = React.useState(false);

  // Get all crops from farmer's farms
  const farms = mockDataService.getFarmsByFarmer('user-1');
  const crops = farms.flatMap(f => f.crops);

  // Get harvest eligibility for each crop
  const harvestStatus = crops.map(crop => ({
    ...crop,
    harvestEligibility: mockDataService.checkHarvestEligibility(crop.id),
  }));

  const eligibleCrops = harvestStatus.filter(c => c.harvestEligibility.status === 'eligible');
  const ineligibleCrops = harvestStatus.filter(c => c.harvestEligibility.status === 'ineligible');
  const pendingCrops = harvestStatus.filter(c => c.harvestEligibility.status === 'ineligible');

  const refreshStatus = async () => {
    setRefreshing(true);
    await new Promise(resolve => setTimeout(resolve, 1000));
    setRefreshing(false);
  };

  return (
    <div className="space-y-6">
      <div className="flex justify-between items-center">
        <h1 className="text-2xl font-bold text-slate-900">{t('harvest')}</h1>
        <div className="flex gap-2">
          <Button variant="secondary" onClick={refreshStatus} disabled={refreshing}>
            <RefreshCw size={20} className={`mr-2 ${refreshing ? 'animate-spin' : ''}`} />
            Refresh
          </Button>
        </div>
      </div>

      {/* Eligibility Summary */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
        <EligibilityCard
          icon={<CheckCircle size={24} />}
          title="Eligible for Harvest"
          count={eligibleCrops.length}
        />
        <EligibilityCard
          icon={<AlertCircle size={24} />}
          title="Pending Verification"
          count={pendingCrops.length}
        />
        <EligibilityCard
          icon={<Clock size={24} />}
          title="Not Yet Eligible"
          count={ineligibleCrops.length}
        />
      </div>

      {/* Harvest Eligibility Details */}
      <Card className="p-6">
        <div className="space-y-4">
          <h3 className="text-lg font-semibold text-slate-900">Crop Harvest Status</h3>

          {harvestStatus.length === 0 ? (
            <div className="text-center py-8">
              <Sprout size={48} className="text-slate-300 mx-auto mb-4" />
              <h4 className="font-medium text-slate-900 mb-2">No crops planted</h4>
              <p className="text-slate-500">Plant crops to check harvest eligibility.</p>
            </div>
          ) : (
            <div className="grid grid-cols-1 gap-4">
              {harvestStatus.map(crop => (
                <CropEligibilityCard key={crop.id} crop={crop} />
              ))}
            </div>
          )}
        </div>
      </Card>

      {/* Action Panel */}
      {eligibleCrops.length > 0 && (
        <Card className="p-6 bg-green-50 border-green-200">
          <div className="flex items-start gap-4">
            <CheckCircle size={28} className="text-green-600" />
            <div className="flex-1">
              <h3 className="text-lg font-semibold text-green-900 mb-2">
                {eligibleCrops.length} Crop(s) Ready for Harvest!
              </h3>
              <p className="text-green-800 mb-4">
                These crops have passed all compliance checks and are ready for harvesting.
              </p>
              <div className="flex gap-2">
                <Button variant="primary" size="sm">
                  <Calendar size={16} className="mr-2" />
                  Prepare for Harvest
                </Button>
                <Button variant="secondary" size="sm">
                  <FileText size={16} className="mr-2" />
                  View PHI Schedule
                </Button>
              </div>
            </div>
          </div>
        </Card>
      )}
    </div>
  );
}

// Eligibility Card
interface EligibilityCardProps {
  icon: React.ReactNode;
  title: string;
  count: number;
}

function EligibilityCard({ icon, title, count }: EligibilityCardProps) {
  return (
    <Card className="p-4">
      <div className="flex items-center gap-3">
        <div className="p-2 bg-white rounded-full">
          {icon}
        </div>
        <div>
          <p className="text-xs text-slate-500">{title}</p>
          <p className="text-2xl font-bold text-slate-900">{count}</p>
        </div>
      </div>
    </Card>
  );
}

// Individual Crop Eligibility Card
interface CropEligibilityCardProps {
  crop: {
    id: string;
    name: string;
    variety: string;
    plantedDate: string;
    pesticideApplications: any[];
    harvestEligibility: {
      status: 'eligible' | 'ineligible' | 'pending_verification';
      reason?: string;
      nextEligibleDate?: string;
      pendingApplications: any[];
    };
  };
}

function CropEligibilityCard({ crop }: CropEligibilityCardProps) {
  const { harvestEligibility } = crop;
  const isEligible = harvestEligibility.status === 'eligible';

  return (
    <div className={`border rounded-xl p-4 ${isEligible ? 'border-green-200 bg-green-50' : 'border-slate-200'}`}>
      <div className="flex justify-between items-start mb-3">
        <div>
          <h4 className="font-semibold text-slate-900">{crop.name} ({crop.variety})</h4>
          <p className="text-sm text-slate-500">Planted: {new Date(crop.plantedDate).toLocaleDateString()}</p>
        </div>
        <StatusBadge status={harvestEligibility.status} type="harvest" />
      </div>

      {!isEligible && (
        <div className="bg-white rounded-lg p-3 mb-3">
          <p className="text-sm text-slate-600">
            <strong>Reason:</strong> {harvestEligibility.reason || 'Pending verification'}
          </p>
          {harvestEligibility.nextEligibleDate && (
            <p className="text-sm text-amber-600 mt-1">
              <Clock size={14} className="inline mr-1" />
              Next eligible date: {new Date(harvestEligibility.nextEligibleDate).toLocaleDateString()}
            </p>
          )}
        </div>
      )}

      {isEligible && (
        <div className="bg-green-100 border border-green-200 rounded-lg p-3 mb-3">
          <p className="text-sm text-green-800">
            <CheckCircle size={14} className="inline mr-1" />
            All pre-harvest intervals have passed. Ready for harvest!
          </p>
        </div>
      )}

      <div className="flex items-center justify-between">
        <span className="text-xs text-slate-500">
          {crop.pesticideApplications.length} pesticide application(s)
        </span>
        <button className="text-sm text-primary hover:underline">
          View Details
        </button>
      </div>
    </div>
  );
}