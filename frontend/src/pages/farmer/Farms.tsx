/**
 * Farmer Farms Page - Farm Management
 * KrishiTrace AI - Farmer View
 */
import { useTranslation } from 'react-i18next';
import { Sprout, MapPin, Plus, Edit, CheckCircle } from 'lucide-react';
import { Card } from '../../components/ui/card';
import { Button } from '../../components/common';
import { StatusBadge } from '../../components/shared/StatusBadge';
import { mockDataService } from '../../services/mockData';

export default function FarmsPage() {
  const { t } = useTranslation('common');

  const farms = mockDataService.getFarmsByFarmer('user-1');

  return (
    <div className="space-y-6">
      <div className="flex justify-between items-center">
        <h1 className="text-2xl font-bold text-slate-900">{t('farms')}</h1>
        <Button variant="primary">
          <Plus size={20} className="mr-2" />
          Register New Farm
        </Button>
      </div>

      {farms.length === 0 ? (
        <Card className="p-8 text-center">
          <Sprout size={64} className="text-slate-300 mx-auto mb-4" />
          <h3 className="font-medium text-slate-900 mb-2">No farms registered</h3>
          <p className="text-slate-500 mb-4">
            Register your agricultural land to start tracking crops and pesticide applications.
          </p>
          <Button variant="primary">Register First Farm</Button>
        </Card>
      ) : (
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
          {farms.map(farm => (
            <FarmCard key={farm.id} farm={farm} />
          ))}
        </div>
      )}
    </div>
  );
}

function FarmCard({ farm }: { farm: import('../../types').Farm }) {
  const activeCrop = farm.crops[0];
  const hasApplications = activeCrop?.pesticideApplications?.filter(a => !a.verified).length || 0;

  return (
    <Card className="p-4">
      <div className="space-y-4">
        {/* Header */}
        <div className="flex justify-between items-start">
          <div className="flex-1">
            <h3 className="text-lg font-semibold text-slate-900">{farm.name}</h3>
            <div className="flex items-center gap-2 mt-1">
              <MapPin size={14} className="text-slate-500" />
              <span className="text-sm text-slate-500">{farm.location.address}</span>
            </div>
          </div>
          <StatusBadge status={farm.verified ? 'verified' : 'pending'} type="verification" />
        </div>

        {/* Farm Details */}
        <div className="grid grid-cols-2 gap-4 text-sm">
          <div>
            <p className="text-slate-500 mb-1">Area</p>
            <p className="font-medium text-slate-900">{farm.area} acres</p>
          </div>
          <div>
            <p className="text-slate-500 mb-1">Crops</p>
            <p className="font-medium text-slate-900">{farm.crops.length}</p>
          </div>
          <div>
            <p className="text-slate-500 mb-1">Applications</p>
            <p className="font-medium text-slate-900">{hasApplications} pending</p>
          </div>
          <div>
            <p className="text-slate-500 mb-1">Registered</p>
            <p className="font-medium text-slate-900">
              {new Date(farm.createdAt).toLocaleDateString()}
            </p>
          </div>
        </div>

        {/* Verification Status */}
        {!farm.verified && (
          <div className="bg-amber-50 border border-amber-200 rounded-lg p-3">
            <div className="flex items-center gap-3">
              <CheckCircle size={16} className="text-amber-600" />
              <div>
                <p className="text-sm font-medium text-amber-900">Verification Pending</p>
                <p className="text-xs text-amber-800">Complete verification through Agricultural Officer</p>
              </div>
            </div>
          </div>
        )}

        {/* Action Buttons */}
        <div className="flex gap-2 pt-2 border-t border-slate-100">
          <button className="flex-1 flex items-center justify-center gap-2 p-2 bg-secondary/10 text-secondary rounded-lg hover:bg-secondary/20 transition-colors">
            <MapPin size={16} />
            <span className="text-sm">View Map</span>
          </button>
          <button className="flex-1 flex items-center justify-center gap-2 p-2 bg-slate-100 text-slate-700 rounded-lg hover:bg-slate-200 transition-colors">
            <Edit size={16} />
            <span className="text-sm">Edit</span>
          </button>
        </div>
      </div>
    </Card>
  );
}