/**
 * Farmer Dashboard
 * Mobile-first design for crop management, pesticide applications, and harvest eligibility
 * KrishiTrace AI - Farmer View
 */
import React from 'react';
import { useTranslation } from 'react-i18next';
import {
  Sprout,
  ClipboardList,
  PackageCheck,
  Calendar,
  AlertCircle,
  Phone,
} from 'lucide-react';
import { Card } from '../../components/ui/card';
import { StatusBadge } from '../../components/shared/StatusBadge';
import { DataTable } from '../../components/shared/DataTable';
import { mockDataService } from '../../services/mockData';

export default function FarmerDashboard() {
  const { t } = useTranslation('common');

  // Get farmer's farms
  const farms = mockDataService.getFarmsByFarmer('user-1');
  const crops = farms.flatMap(f => f.crops);
  const batches = mockDataService.getBatches();
  const applications = mockDataService.getPesticideApplications();

  // Calculate upcoming actions
  const nextHarvestDate = crops
    .filter(c => c.expectedHarvestDate)
    .sort((a, b) => new Date(a.expectedHarvestDate!).getTime() - new Date(b.expectedHarvestDate!).getTime())[0]
    ?.expectedHarvestDate;

  const pendingEligibility = crops.filter(c => {
    const eligibility = mockDataService.checkHarvestEligibility(c.id);
    return eligibility.status === 'ineligible' || eligibility.status === 'pending_verification';
  });

  return (
    <div className="space-y-6">
      {/* Header with Quick Actions */}
      <div className="flex justify-between items-start">
        <div>
          <h1 className="text-2xl font-bold text-slate-900">{t('dashboard')}</h1>
          <p className="text-slate-600 mt-1">Welcome back! Manage your farms and crops from here.</p>
        </div>
        <button className="p-3 bg-primary text-white rounded-xl hover:bg-primary-dark transition-colors">
          <Phone size={20} />
        </button>
      </div>

      {/* Quick Summary Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        <QuickCard
          icon={<Sprout size={24} />}
          title="My Farms"
          value={farms.length.toString()}
          href="/farmer/farms"
        />
        <QuickCard
          icon={<Calendar size={24} />}
          title="Upcoming Harvest"
          value={nextHarvestDate ? new Date(nextHarvestDate).toLocaleDateString() : '-'}
          href="/farmer/harvest"
        />
        <QuickCard
          icon={<PackageCheck size={24} />}
          title="My Batches"
          value={batches.filter((b) => farms.some(f => f.crops.some(c => c.id === b.cropId))).length.toString()}
          href="/farmer/batches"
        />
        <QuickCard
          icon={<ClipboardList size={24} />}
          title="App Pending"
          value={applications.filter(a => !a.verified).length.toString()}
          href="/farmer/applications"
        />
      </div>

      {/* Harvest Eligibility Alert */}
      {pendingEligibility.length > 0 && (
        <Card className="p-4 border-yellow-200 bg-yellow-50">
          <div className="flex items-start gap-3">
            <AlertCircle size={24} className="text-yellow-600 flex-shrink-0" />
            <div>
              <p className="font-semibold text-yellow-900">Harvest Eligibility Pending</p>
              <p className="text-yellow-800 text-sm mt-1">
                {pendingEligibility.length} crop(s) need application verification before harvest.
              </p>
              <button className="text-yellow-900 underline text-sm mt-2">
                Check now
              </button>
            </div>
          </div>
        </Card>
      )}

      {/* Farms Section */}
      <div>
        <h2 className="text-xl font-semibold text-slate-900 mb-4">My Farms</h2>
        {farms.length === 0 ? (
          <Card className="p-8 text-center">
            <Sprout size={48} className="text-slate-300 mx-auto mb-4" />
            <h3 className="font-medium text-slate-900 mb-2">No farms registered</h3>
            <p className="text-slate-500 mb-4">Register your farm to start tracking crops and applications.</p>
            <button className="px-4 py-2 bg-primary text-white rounded-lg hover:bg-primary-dark transition-colors">
              Register Farm
            </button>
          </Card>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {farms.map(farm => (
              <FarmCard key={farm.id} farm={farm} />
            ))}
          </div>
        )}
      </div>

      {/* Recent Activity */}
      <div>
        <h2 className="text-xl font-semibold text-slate-900 mb-4">Recent Activity</h2>
        <DataTable
          data={applications.slice(0, 5).map(app => ({
            pesticide: app.pesticide.name,
            applicationDate: app.applicationDate,
            complianceStatus: app.complianceStatus,
          }))}
          columns={[
            {
              key: 'pesticide',
              header: 'Pesticide',
              accessor: (row) => row.pesticide,
            },
            {
              key: 'applicationDate',
              header: 'Applied On',
              accessor: (row) => new Date(row.applicationDate).toLocaleDateString(),
            },
            {
              key: 'complianceStatus',
              header: 'Status',
              render: (value) => <StatusBadge status={value as string} type="compliance" />,
            },
          ]}
          pageSize={5}
        />
      </div>
    </div>
  );
}

// Quick Action Card
interface QuickCardProps {
  icon: React.ReactNode;
  title: string;
  value: string;
  href: string;
}

function QuickCard({ icon, title, value, href }: QuickCardProps) {
  return (
    <a href={href} className="block bg-white rounded-xl shadow-sm p-4 border border-slate-200 hover:shadow-md transition-shadow">
      <div className="flex items-center gap-3">
        <div className="p-2 bg-secondary/10 rounded-full text-secondary">
          {icon}
        </div>
        <div>
          <p className="text-xs text-slate-500">{title}</p>
          <p className="text-lg font-bold text-slate-900">{value}</p>
        </div>
      </div>
    </a>
  );
}

// Farm Card Component
function FarmCard({ farm }: { farm: import('../../types').Farm }) {
  const activeCrop = farm.crops[0];
  const hasApplications = activeCrop?.pesticideApplications?.filter(a => !a.verified).length || 0;

  return (
    <Card className="p-4">
      <div className="space-y-3">
        <div className="flex justify-between items-start">
          <div className="flex-1">
            <h3 className="text-lg font-semibold text-slate-900">{farm.name}</h3>
            <div className="flex items-center gap-2 mt-1">
              <span className="text-sm text-slate-500">{farm.location.address}</span>
            </div>
          </div>
          <StatusBadge status={farm.verified ? 'verified' : 'pending'} type="verification" />
        </div>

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
      </div>
    </Card>
  );
}