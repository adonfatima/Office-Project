import { TransactionStatus } from "./adminPayment.type";

export enum OnboardingStatus {
    NOT_STARTED = 'NOT_STARTED',
    PENDING = 'PENDING',
    COMPLETE = 'COMPLETE',
}

export interface DriverPayoutStatus {
    stripeAccountId: string | null;
    onboardingStatus: OnboardingStatus;
    payoutEnabled: boolean;
    stripeAccount?: {
        id: string;
        details_submitted: boolean;
        charges_enabled: boolean;
        payouts_enabled: boolean;
        requirements: any;
    };
}

export interface DriverPaymentStats {
    lifetimeEarnings: number;
    totalRides: number;
    completedRides: number;
    totalMiles: number;
    monthlyBreakdown: {
        month: string;
        earnings: number;
        count: number;
    }[];
}

export interface CreateOnboardingLinkDto {
    refreshUrl: string;
    returnUrl: string;
}

export interface DriverTransaction {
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

    shelterName: string;
    animalName: string;

    driverPayout: number;
    totalCost: number;
}
