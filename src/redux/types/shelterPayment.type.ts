import { TransactionStatus } from "./adminPayment.type";

export interface ShelterPaymentStats {
    totalSpent: number;
    totalRides: number;
    completedRides: number;
    totalMiles: number;
    monthlyBreakdown: {
        month: string;
        spent: number;
        count: number;
    }[];
}

export interface PaymentMethod {
    id: string;
    type: string;
    card?: {
        brand: string;
        last4: string;
        exp_month: number;
        exp_year: number;
    };
}

export interface PaymentMethodResponse {
    hasPaymentMethod: boolean;
    paymentMethod?: PaymentMethod;
}

export interface SetupIntentResponse {
    alreadyAdded: boolean;
    clientSecret?: string;
    customerId?: string;
    message?: string;
}

export interface ShelterTransaction {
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

    driverName: string;
    animalName: string;

    totalCost: number;
}
