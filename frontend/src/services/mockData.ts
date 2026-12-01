/**
 * Mock Data Services for KrishiTrace AI
 * Phase 6: Mock services with structure for future API replacement
 */

import {
  User,
  UserRole,
  Farm,
  Crop,
  Pesticide,
  PesticideApplication,
  Batch,
  SystemStats,
  OfficerStats,
  HarvestEligibility,
} from '../types';

// Mock Pesticides
const MOCK_PESTICIDES: Pesticide[] = [
  { id: 'p1', name: 'Diazinon', chemicalName: 'Diazinon', authorized: true, maxResidueLimit: 0.05 },
  { id: 'p2', name: 'Chlorpyrifos', chemicalName: 'Chlorpyrifos', authorized: false },
  { id: 'p3', name: 'Imidacloprid', chemicalName: 'Imidacloprid', authorized: true, maxResidueLimit: 0.01 },
  { id: 'p4', name: 'Glyphosate', chemicalName: 'Glyphosate', authorized: true, maxResidueLimit: 1.0 },
];

// Mock Pesticide Applications
const MOCK_PESTICIDE_APPLICATIONS: PesticideApplication[] = [
  {
    id: 'app1',
    cropId: 'c1',
    pesticideId: 'p1',
    pesticide: MOCK_PESTICIDES[0],
    amountApplied: 2.5,
    applicationMethod: 'spray',
    applicationDate: '2024-01-10',
    preHarvestIntervalDays: 14,
    complianceStatus: 'compliant',
    verified: true,
    verifiedBy: 'Officer-001',
    verifiedAt: '2024-01-12',
  },
  {
    id: 'app2',
    cropId: 'c1',
    pesticideId: 'p3',
    pesticide: MOCK_PESTICIDES[2],
    amountApplied: 1.0,
    applicationMethod: 'spray',
    applicationDate: '2024-01-15',
    preHarvestIntervalDays: 7,
    complianceStatus: 'compliant',
  },
];

// Mock Crops
const MOCK_CROPS: Crop[] = [
  {
    id: 'c1',
    farmId: 'f1',
    name: 'Rice',
    variety: 'IR-64',
    plantedDate: '2024-01-01',
    expectedHarvestDate: '2024-03-15',
    status: 'harvested',
    pesticideApplications: [MOCK_PESTICIDE_APPLICATIONS[0], MOCK_PESTICIDE_APPLICATIONS[1]],
  },
  {
    id: 'c2',
    farmId: 'f1',
    name: 'Tomato',
    variety: 'Cherry',
    plantedDate: '2024-02-01',
    expectedHarvestDate: '2024-05-01',
    status: 'growing',
    pesticideApplications: [],
  },
];

// Mock Farms
const MOCK_FARMS: Farm[] = [
  {
    id: 'f1',
    farmerId: 'user-1',
    name: 'Sunrise Organic Farms',
    area: 5.5,
    location: {
      latitude: 19.8918,
      longitude: 72.9128,
      address: 'Mid-level, near Dharavi, Mumbai',
    },
    crops: MOCK_CROPS,
    createdAt: '2024-01-01',
    verified: true,
    verificationDate: '2024-01-05',
  },
];

// Mock Batches
const MOCK_BATCHES: Batch[] = [
  {
    id: 'b1',
    batchNumber: 'BT-2024-001',
    cropId: 'c1',
    harvestDate: '2024-03-15',
    quantity: 500,
    status: 'verified',
    qrCode: 'https://krishitrace.ai/verify/BT-2024-001',
    verificationToken: 'BT-2024-001-VERIFY-TOKEN',
    traceabilityEvents: [
      { timestamp: '2024-01-01T08:00:00Z', event: 'Farm Registered', actor: 'Farmer' },
      { timestamp: '2024-01-01T09:00:00Z', event: 'Crop Planted', actor: 'Farmer' },
      { timestamp: '2024-01-10T08:00:00Z', event: 'Pesticide Applied', actor: 'Farmer', details: { pesticide: 'Diazinon' } },
      { timestamp: '2024-01-15T08:00:00Z', event: 'Pesticide Applied', actor: 'Farmer', details: { pesticide: 'Imidacloprid' } },
      { timestamp: '2024-03-15T08:00:00Z', event: 'Harvested', actor: 'Farmer' },
      { timestamp: '2024-03-16T10:00:00Z', event: 'Batch Verified', actor: 'Exporter' },
    ],
  },
  {
    id: 'b2',
    batchNumber: 'BT-2024-002',
    cropId: 'c2',
    harvestDate: '2024-05-01',
    quantity: 200,
    status: 'created',
    qrCode: 'https://krishitrace.ai/verify/BT-2024-002',
    verificationToken: 'BT-2024-002-VERIFY-TOKEN',
    traceabilityEvents: [
      { timestamp: '2024-02-01T08:00:00Z', event: 'Crop Planted', actor: 'Farmer' },
    ],
  },
];

// Mock Users
export const MOCK_USERS: User[] = [
  {
    id: 'user-1',
    email: 'farmer@krishitrace.ai',
    name: 'Rajesh Kumar',
    role: 'FARMER',
    phone: '+91-98765-43210',
    createdAt: '2024-01-01',
  },
  {
    id: 'user-2',
    email: 'officer@krishitrace.ai',
    name: 'Sunita Mohanty',
    role: 'OFFICER',
    phone: '+91-98765-43211',
    createdAt: '2024-01-01',
  },
  {
    id: 'user-3',
    email: 'admin@krishitrace.ai',
    name: 'Dr. Prakash Behera',
    role: 'ADMIN',
    phone: '+91-98765-43212',
    createdAt: '2024-01-01',
  },
  {
    id: 'user-4',
    email: 'exporter@krishitrace.ai',
    name: 'Amitabh Sharma',
    role: 'EXPORTER',
    phone: '+91-98765-43213',
    createdAt: '2024-01-01',
  },
];

// Mock Data Service
class MockDataService {
  // ============================================
  // AUTH & USER
  // ============================================
  getUsers(): User[] {
    return MOCK_USERS;
  }

  getUserById(id: string): User | undefined {
    return MOCK_USERS.find(u => u.id === id);
  }

  getUsersByRole(role: UserRole): User[] {
    return MOCK_USERS.filter(u => u.role === role);
  }

  // ============================================
  // FARMS
  // ============================================
  getFarms(): Farm[] {
    return MOCK_FARMS;
  }

  getFarmsByFarmer(farmerId: string): Farm[] {
    return MOCK_FARMS.filter(f => f.farmerId === farmerId);
  }

  getFarmById(id: string): Farm | undefined {
    return MOCK_FARMS.find(f => f.id === id);
  }

  // ============================================
  // CROPS
  // ============================================
  getCrops(): Crop[] {
    return MOCK_CROPS;
  }

  getCropsByFarm(farmId: string): Crop[] {
    return MOCK_CROPS.filter(c => c.farmId === farmId);
  }

  getCropById(id: string): Crop | undefined {
    return MOCK_CROPS.find(c => c.id === id);
  }

  // ============================================
  // PESTICIDES
  // ============================================
  getPesticides(): Pesticide[] {
    return MOCK_PESTICIDES;
  }

  getPesticideById(id: string): Pesticide | undefined {
    return MOCK_PESTICIDES.find(p => p.id === id);
  }

  // ============================================
  // PESTICIDE APPLICATIONS
  // ============================================
  getPesticideApplications(): PesticideApplication[] {
    return MOCK_PESTICIDE_APPLICATIONS;
  }

  getApplicationsByCrop(cropId: string): PesticideApplication[] {
    return MOCK_PESTICIDE_APPLICATIONS.filter(a => a.cropId === cropId);
  }

  getApplicationById(id: string): PesticideApplication | undefined {
    return MOCK_PESTICIDE_APPLICATIONS.find(a => a.id === id);
  }

  // ============================================
  // BATCHES
  // ============================================
  getBatches(): Batch[] {
    return MOCK_BATCHES;
  }

  getBatchByNumber(batchNumber: string): Batch | undefined {
    return MOCK_BATCHES.find(b => b.batchNumber === batchNumber);
  }

  getBatchById(id: string): Batch | undefined {
    return MOCK_BATCHES.find(b => b.id === id);
  }

  getBatchesByStatus(status: Batch['status']): Batch[] {
    return MOCK_BATCHES.filter(b => b.status === status);
  }

  // ============================================
  // STATISTICS
  // ============================================
  getSystemStats(): SystemStats {
    return {
      totalFarms: MOCK_FARMS.length,
      totalFarmers: MOCK_USERS.filter(u => u.role === 'FARMER').length,
      totalCrops: MOCK_CROPS.filter(c => c.status === 'harvested').length,
      totalBatches: MOCK_BATCHES.length,
      totalApplications: MOCK_PESTICIDE_APPLICATIONS.length,
      complianceRate: 92.5,
      pendingVerifications: 3,
    };
  }

  getOfficerStats(_officerId: string): OfficerStats {
    return {
      pendingVerifications: 3,
      farmsVerified: 12,
      applicationsReviewed: 45,
      batchesApproved: 28,
    };
  }

  // ============================================
  // HARVEST ELIGIBILITY
  // ============================================
  checkHarvestEligibility(cropId: string): HarvestEligibility {
    const crop = this.getCropById(cropId);
    const applications = this.getApplicationsByCrop(cropId);

    if (!crop) {
      return {
        cropId,
        status: 'ineligible',
        reason: 'Crop not found',
        pendingApplications: [],
      };
    }

    const unverifiedApps = applications.filter(a => !a.verified);
    const nonCompliantApps = applications.filter(a => a.complianceStatus === 'non-compliant');

    if (nonCompliantApps.length > 0) {
      return {
        cropId,
        status: 'ineligible',
        reason: 'Non-compliant pesticide applications detected',
        pendingApplications: nonCompliantApps,
      };
    }

    if (unverifiedApps.length > 0) {
      const oldestApp = new Date(unverifiedApps[0].applicationDate);
      const phi = unverifiedApps[0].preHarvestIntervalDays || 7;
      const nextEligibleDate = new Date(oldestApp);
      nextEligibleDate.setDate(nextEligibleDate.getDate() + phi);

      return {
        cropId,
        status: 'ineligible',
        reason: 'Verification pending',
        nextEligibleDate: nextEligibleDate.toISOString(),
        pendingApplications: unverifiedApps,
      };
    }

    return {
      cropId,
      status: 'eligible',
      pendingApplications: [],
    };
  }

  // ============================================
  // VERIFICATION
  // ============================================
  getVerificationResult(token: string) {
    const batch = this.getBatchByNumber(token) || this.getBatches().find(b => b.verificationToken === token);

    if (!batch) {
      return null;
    }

    const crop = this.getCropById(batch.cropId);
    const farm = this.getFarmById(crop?.farmId || '');

    return {
      batchNumber: batch.batchNumber,
      farmName: farm?.name || 'Unknown Farm',
      cropType: crop?.name || 'Unknown Crop',
      status: batch.status === 'verified' ? 'verified' : batch.status === 'expired' ? 'expired' : 'pending',
      verifiedAt: batch.traceabilityEvents.find(e => e.event === 'Batch Verified')?.timestamp || batch.harvestDate,
      phCheckDate: batch.harvestDate,
      residueTestPassed: true,
      mrlCompliance: 95,
      traceEvents: batch.traceabilityEvents,
    };
  }
}

export const mockDataService = new MockDataService();