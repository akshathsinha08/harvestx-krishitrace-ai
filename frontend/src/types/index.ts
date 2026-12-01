/**
 * Type definitions for KrishiTrace AI
 * Phase 6: Component Development
 */

// User types
export type UserRole = 'ADMIN' | 'OFFICER' | 'FARMER' | 'EXPORTER';

export interface User {
  id: string;
  email: string;
  name: string;
  role: UserRole;
  phone?: string;
  profilePicture?: string;
  createdAt: string;
}

// Farm types
export interface Farm {
  id: string;
  farmerId: string;
  name: string;
  area: number; // in acres/hectares
  location: {
    latitude: number;
    longitude: number;
    address?: string;
  };
  crops: Crop[];
  createdAt: string;
  verified: boolean;
  verificationDate?: string;
  verificationOfficerId?: string;
}

// Crop types
export interface Crop {
  id: string;
  farmId: string;
  name: string;
  variety: string;
  plantedDate: string;
  expectedHarvestDate?: string;
  status: 'planted' | 'growing' | 'harvested' | 'sold';
  pesticideApplications: PesticideApplication[];
}

// Pesticide types
export interface Pesticide {
  id: string;
  name: string;
  chemicalName: string;
  authorized: boolean;
  maxResidueLimit?: number; // MRL
}

export interface PesticideApplication {
  id: string;
  cropId: string;
  pesticideId: string;
  pesticide: Pesticide;
  amountApplied: number; // in liters or kg
  applicationMethod: 'spray' | 'dust' | 'fumigation' | 'granular';
  applicationDate: string;
  preHarvestIntervalDays?: number; // PHI
  complianceStatus: 'compliant' | 'non-compliant' | 'pending';
  verified?: boolean;
  verifiedBy?: string;
  verifiedAt?: string;
}

// Batch types
export interface Batch {
  id: string;
  batchNumber: string;
  cropId: string;
  harvestDate: string;
  quantity: number; // in kg or liters
  status: 'created' | 'verified' | 'expired' | 'sold';
  qrCode: string;
  verificationToken: string;
  traceabilityEvents: TraceabilityEvent[];
  cropName?: string; // Derived/optional field for display
}

// Traceability Event
export interface TraceabilityEvent {
  timestamp: string;
  event: string;
  actor: string;
  details?: Record<string, unknown>;
}

// Compliance types
export type HarvestEligibilityStatus = 'eligible' | 'ineligible' | 'pending_verification';

export interface HarvestEligibility {
  cropId: string;
  status: HarvestEligibilityStatus;
  reason?: string;
  nextEligibleDate?: string;
  pendingApplications: PesticideApplication[];
}

// Statistics types
export interface SystemStats {
  totalFarms: number;
  totalFarmers: number;
  totalCrops: number;
  totalBatches: number;
  totalApplications: number;
  complianceRate: number;
  pendingVerifications: number;
}

export interface OfficerStats {
  pendingVerifications: number;
  farmsVerified: number;
  applicationsReviewed: number;
  batchesApproved: number;
}

// Verification types
export interface VerificationResult {
  batchNumber: string;
  farmName: string;
  cropType: string;
  status: 'verified' | 'pending' | 'expired';
  verifiedAt: string;
  phCheckDate: string;
  residueTestPassed: boolean;
  mrlCompliance: number; // percentage
  traceEvents: TraceabilityEvent[];
}

// Report types
export interface ComplianceReport {
  id: string;
  date: string;
  officerId: string;
  totalInspections: number;
  compliant: number;
  nonCompliant: number;
  violations: string[];
  recommendations: string[];
}

export interface TraceabilityReport {
  batchId: string;
  batchNumber: string;
  farm: Farm;
  crop: Crop;
  applications: PesticideApplication[];
  harvest: {
    date: string;
    quantity: number;
  };
  verification: VerificationResult;
  generatedAt: string;
  expiresAt: string;
}