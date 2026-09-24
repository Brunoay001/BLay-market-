export type Role = 'customer' | 'provider' | 'affiliate' | 'admin';

export type City = 'Lagos' | 'Abuja' | 'Port Harcourt' | 'Ibadan' | 'Enugu';

export type TradeCategory =
  | 'Solar & Inverters'
  | 'Electrical'
  | 'Plumbing'
  | 'AC & Refrigeration'
  | 'Carpentry & Woodwork'
  | 'Painting & Screeding'
  | 'Generator Repair'
  | 'Tiling & Masonry';

export interface CommunityVouch {
  id: string;
  voucherName: string;
  voucherRole: string; // e.g. "Chairman, Alaba Int'l Electrical Association" or "Lead Facility Mgr, Lekki Gardens"
  relationship: string; // "Known & Inspected for 6 years"
  date: string;
  phoneOrContactMasked: string;
  verifiedStatus: boolean;
  comment: string;
}

export interface PortfolioItem {
  id: string;
  title: string;
  description: string;
  location: string;
  completedDate: string;
  imageUrl: string;
}

export interface Artisan {
  id: string;
  name: string;
  phone: string;
  trade: TradeCategory;
  city: City;
  area: string; // e.g. "Lekki Phase 1", "Yaba", "Garki II"
  avatar: string;
  experienceYears: number;
  baseRatePerHour: number; // in NGN
  completedJobsCount: number;
  rating: number; // 4.9
  reviewCount: number;
  escrowSuccessRate: number; // 99%
  ninVerified: boolean;
  ninMasked: string; // "2849*****41"
  bvnVerified: boolean;
  tradeTestCert: string; // "Federal Ministry of Labour Grade 1"
  communityVouches: CommunityVouch[];
  portfolio: PortfolioItem[];
  about: string;
  referredByConnectorCode?: string;
  isTopRated?: boolean;
}

export type EscrowStatus =
  | 'AWAITING_PAYMENT'
  | 'HELD_IN_ESCROW'
  | 'WORK_IN_PROGRESS'
  | 'PENDING_INSPECTION'
  | 'RELEASED_TO_PROVIDER'
  | 'IN_DISPUTE'
  | 'REFUNDED_TO_CUSTOMER'
  | 'SPLIT_SETTLED';

export interface JobUpdate {
  id: string;
  timestamp: string;
  author: 'customer' | 'provider' | 'mediator';
  authorName: string;
  text: string;
  imageUrl?: string;
}

export interface DisputeDetails {
  id: string;
  raisedBy: 'customer' | 'provider';
  reason: string;
  evidenceText: string;
  evidenceImages: string[];
  openedAt: string;
  status: 'OPEN' | 'UNDER_REVIEW' | 'RESOLVED';
  resolutionSummary?: string;
  settlementType?: 'FULL_REFUND' | 'FULL_PAYOUT' | 'PARTIAL_SPLIT';
  settlementCustomerAmount?: number;
  settlementProviderAmount?: number;
}

export interface BookingJob {
  id: string;
  bookingRef: string; // e.g. "AMN-2026-8941"
  artisanId: string;
  artisanName: string;
  artisanTrade: TradeCategory;
  artisanAvatar: string;
  customerId: string;
  customerName: string;
  customerPhone: string;
  title: string;
  description: string;
  location: string;
  city: City;
  budgetNaira: number;
  platformFeeNaira: number; // 5% platform fee held for escrow protection
  totalAmountNaira: number;
  paystackReference?: string;
  paymentMethod?: string;
  escrowStatus: EscrowStatus;
  createdAt: string;
  workStartedAt?: string;
  inspectionRequestedAt?: string;
  completedAt?: string;
  updates: JobUpdate[];
  dispute?: DisputeDetails;
  referredByConnectorCode?: string;
  connectorCommissionCredited?: boolean;
}

export type AffiliateTier = 'Bronze' | 'Silver' | 'Gold';

export interface AttributedArtisan {
  artisanId: string;
  artisanName: string;
  trade: TradeCategory;
  signupDate: string;
  status: 'Active & Verified' | 'Pending Verification';
  completedEscrowJobs: number;
  grossVolumeNaira: number;
  commissionEarnedNaira: number;
  commissionMonthsRemaining: number;
}

export interface BankAccount {
  bankCode: string;
  bankName: string;
  accountNumber: string;
  accountName: string;
}

export interface ConnectorAffiliateProfile {
  code: string; // e.g. "LAGOS-CHIEF-01"
  name: string;
  phone: string;
  roleDescription: string; // e.g. "Chairman, Alaba Electrical Union" or "Facility Manager"
  tier: AffiliateTier;
  commissionRatePercent: number; // 10%, 12.5%, 15%
  clicksCount: number;
  signupsCount: number;
  activeArtisansCount: number;
  totalVolumeNaira: number;
  totalEarningsNaira: number;
  availableBalanceNaira: number;
  pendingBalanceNaira: number;
  bankAccount?: BankAccount;
  attributedArtisans: AttributedArtisan[];
  payoutHistory: {
    id: string;
    date: string;
    amountNaira: number;
    bankName: string;
    accountNumber: string;
    paystackTransferRef: string;
    status: 'SUCCESSFUL' | 'PROCESSING';
  }[];
}

export interface CustomerReferralProfile {
  code: string;
  inviteLink: string;
  creditsEarnedNaira: number; // e.g. 3000
  friendsInvitedCount: number;
  completedBookingsDiscounted: number;
}
