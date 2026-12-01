/**
 * Officer Farmers Page - Farmer Verification
 * KrishiTrace AI - Officer View
 */
import React from 'react';
import { useTranslation } from 'react-i18next';
import {
  Users,
  CheckCircle,
  AlertCircle,
  Clock,
  Search,
} from 'lucide-react';
import { Card } from '../../components/ui/card';
import { StatCard } from '../../components/shared/StatCard';
import { DataTable } from '../../components/shared/DataTable';
import { StatusBadge } from '../../components/shared/StatusBadge';
import { mockDataService } from '../../services/mockData';

export default function FarmersPage() {
  const { t } = useTranslation('common');
  const [searchTerm, setSearchTerm] = React.useState('');
  const [verificationFilter, setVerificationFilter] = React.useState<'all' | 'verified' | 'pending'>('all');

  // Get all farmers (users with FARMER role)
  const allUsers = mockDataService.getUsersByRole('FARMER');
  const farms = mockDataService.getFarms();

  // Get farmer stats
  const farmerWithStats = allUsers.map(user => {
    const userFarms = farms.filter(f => f.farmerId === user.id);
    const verifiedFarms = userFarms.filter(f => f.verified).length;
    const crops = userFarms.flatMap(f => f.crops);
    const applications = crops.flatMap(c => c.pesticideApplications);

    return {
      ...user,
      farmCount: userFarms.length,
      verifiedFarms: verifiedFarms,
      cropCount: crops.length,
      applications: applications.length,
      pendingVerifications: applications.filter(a => !a.verified).length,
    };
  });

  // Filter data
  const filteredFarmers = farmerWithStats.filter(farmer =>
    farmer.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
    farmer.email.toLowerCase().includes(searchTerm.toLowerCase())
  );

  // Transform for DataTable
  const farmersForTable = filteredFarmers.map(farmer => ({
    name: farmer.name,
    email: farmer.email,
    farmCount: farmer.farmCount,
    verifiedFarms: farmer.verifiedFarms,
    pendingVerifications: farmer.pendingVerifications,
  }));

  return (
    <div className="space-y-6">
      <div className="flex justify-between items-center">
        <h1 className="text-2xl font-bold text-slate-900">{t('farmers')}</h1>
        <div className="flex gap-2">
          <select
            value={verificationFilter}
            onChange={(e) => setVerificationFilter(e.target.value as any)}
            className="px-3 py-2 border border-slate-300 rounded-lg text-sm focus:ring-2 focus:ring-secondary"
          >
            <option value="all">All Farmers</option>
            <option value="pending">Pending Verification</option>
            <option value="verified">Verified</option>
          </select>
        </div>
      </div>

      {/* Stats Summary */}
      <div className="grid grid-cols-1 sm:grid-cols-4 gap-4">
        <StatCard
          icon={<Users size={20} />}
          title="Total Farmers"
          value={allUsers.length.toString()}
        />
        <StatCard
          icon={<CheckCircle size={20} />}
          title="Verified"
          value={farms.filter(f => f.verified).length.toString()}
        />
        <StatCard
          icon={<Clock size={20} />}
          title="Pending"
          value={farms.filter(f => !f.verified).length.toString()}
        />
      </div>

      {/* Search & Filters */}
      <div className="flex gap-4">
        <div className="relative flex-1">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 size=4 text-slate-400" />
          <input
            type="text"
            placeholder="Search by name or email..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="w-full pl-10 pr-4 py-2 border border-slate-300 rounded-lg focus:ring-2 focus:ring-secondary"
          />
        </div>
      </div>

      {/* Farmers List */}
      <Card className="p-6">
        <h3 className="text-lg font-semibold text-slate-900 mb-4">
          Farmers ({farmersForTable.length})
        </h3>
        <div className="overflow-x-auto">
          <DataTable
            data={farmersForTable}
            columns={[
              {
                key: 'name',
                header: 'Farmer Name',
                accessor: (row) => row.name,
              },
              {
                key: 'email',
                header: 'Email',
                accessor: (row) => row.email,
              },
              {
                key: 'farmCount',
                header: 'Farms',
                accessor: (row) => row.farmCount.toString(),
              },
              {
                key: 'verifiedFarms',
                header: 'Verified',
                accessor: (row) => row.verifiedFarms.toString(),
              },
              {
                key: 'pendingVerifications',
                header: 'Pending Apps',
                accessor: (row) => row.pendingVerifications.toString(),
              },
              {
                key: 'status',
                header: 'Status',
                render: (_, row: any) => (
                  <StatusBadge
                    status={row.verifiedFarms < row.farmCount ? 'pending' : 'verified'}
                    type="verification"
                  />
                ),
              },
            ]}
            pageSize={10}
          />
        </div>
      </Card>

      {/* Verification Summary */}
      <Card className="p-6">
        <h3 className="text-lg font-semibold text-slate-900 mb-4">Verification Summary</h3>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          <div className="bg-green-50 border border-green-200 rounded-lg p-4">
            <div className="flex items-center gap-3">
              <CheckCircle size={20} className="text-green-600" />
              <div>
                <p className="text-sm text-green-700">Fully Verified</p>
                <p className="text-lg font-bold text-green-900">
                  {allUsers.filter(u => farms.every(f => f.verified || f.farmerId !== u.id)).length}
                </p>
              </div>
            </div>
          </div>

          <div className="bg-amber-50 border border-amber-200 rounded-lg p-4">
            <div className="flex items-center gap-3">
              <Clock size={20} className="text-amber-600" />
              <div>
                <p className="text-sm text-amber-700">Partially Verified</p>
                <p className="text-lg font-bold text-amber-900">
                  {farms.filter(f => !f.verified).length}
                </p>
              </div>
            </div>
          </div>

          <div className="bg-red-50 border border-red-200 rounded-lg p-4">
            <div className="flex items-center gap-3">
              <AlertCircle size={20} className="text-red-600" />
              <div>
                <p className="text-sm text-red-700">Needs Attention</p>
                <p className="text-lg font-bold text-red-900">
                  {farms.filter(f => !f.verified && f.crops.some(c => c.pesticideApplications.some(a => a.complianceStatus === 'non-compliant'))).length}
                </p>
              </div>
            </div>
          </div>
        </div>
      </Card>
  </div>
  );
}