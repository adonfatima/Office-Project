export enum TransactionStatus {
  PENDING = 'PENDING',
  PROCESSING = 'PROCESSING',
  CHARGED = 'CHARGED',
  TRANSFERRED = 'TRANSFERRED',
  FAILED = 'FAILED',
  REFUNDED = 'REFUNDED',
  HOLD = 'HOLD',
}

export enum PaymentMode {
  VOLUNTEER = 'VOLUNTEER',
  PAID = 'PAID',
}

export enum ComplexityType {
  STANDARD = 'STANDARD',
  DIFFICULT = 'DIFFICULT',
  DANGEROUS = 'DANGEROUS',
}

export interface DetailedTransaction {
  id: string;
  status: TransactionStatus;
  amount: number;
  currency: string;
  createdAt: string;
  completedAt?: string | null;

  transportId: string;
  transportDate: string;
  pickupLocation: string;
  dropOffLocation: string;
  distanceMiles: number;
  durationMinutes: number;

  driverId?: string | null;
  driverName: string;

  shelterId?: string | null;
  shelterName: string;

  animalName: string;

  ratePerMile: number;
  ratePerMinute: number;
  distanceCost: number;
  timeCost: number;
  complexityFee: number;
  platformFee: number;
  driverPayout: number;
  totalCost: number;
}

export interface PaymentStats {
  totalRevenue: number;
  totalDriverPayouts: number;
  totalPlatformFees: number;
  totalTransactions: number;
  pendingTransactions: number;
  completedTransactions: number;
  failedTransactions: number;
  totalMiles: number;
  totalRides: number;
  activeRides: number;
  monthlyBreakdown: {
    month: string;
    revenue: number;
    payouts: number;
    count: number;
  }[];
}

export interface PaymentSettings {
  id: string;
  driverPaymentsEnabled: boolean;
  platformFeesEnabled: boolean;
  timeBasedPricingEnabled: boolean;
  paymentMode: PaymentMode;
  paymentEnabled: boolean;
  automaticPayoutsEnabled: boolean;
  payoutDayOfMonth?: number | null;
}

export interface PricingRule {
  id: string;
  ratePerMile: number;
  ratePerMinute: number;
  baseFare: number;
  platformFeePercent: number;
  minPayout: number;
  effectiveDate: string;
  calculationVersion: number;
}

export interface ComplexityFee {
  id: string;
  type: ComplexityType;
  amount: number;
  multiAnimalFlatFee: number;
}

export interface GetTransactionDto {
  status?: TransactionStatus;
  page?: number;
  limit?: number;
}

export interface UpdatePaymentSettingsDto {
  driverPaymentsEnabled?: boolean;
  platformFeesEnabled?: boolean;
  timeBasedPricingEnabled?: boolean;
  paymentMode?: PaymentMode;
  paymentEnabled?: boolean;
  automaticPayoutsEnabled?: boolean;
  payoutDayOfMonth?: number;
}

export interface UpdatePricingRuleDto {
  ratePerMile: number;
  ratePerMinute: number;
  baseFare: number;
  platformFeePercent: number;
  minPayout: number;
}

export interface UpdateComplexityFeeDto {
  amount: number;
  multiAnimalFlatFee: number;
}
