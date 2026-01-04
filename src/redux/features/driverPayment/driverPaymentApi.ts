import { baseApi } from '../../hooks/baseApi';
import { TPaginatedResponse, TResponse } from '../../types/common';
import {
    CreateOnboardingLinkDto,
    DriverPaymentStats,
    DriverPayoutStatus,
    DriverTransaction
} from '../../types/driverPayment.type';
import { GetTransactionDto, DetailedTransaction } from '../../types/adminPayment.type';

export const driverPaymentApi = baseApi.injectEndpoints({
    endpoints: (builder) => ({
        getPayoutStatus: builder.query<TResponse<DriverPayoutStatus>, void>({
            query: () => ({
                url: '/driver-payment/payout-status',
                method: 'GET',
            }),
            providesTags: ['DriverPayoutStatus'],
        }),

        createOnboardingLink: builder.mutation<TResponse<{ url: string }>, CreateOnboardingLinkDto>({
            query: (data) => ({
                url: '/driver-payment/onboarding-link',
                method: 'POST',
                body: data,
            }),
        }),

        getLoginLink: builder.mutation<TResponse<{ url: string }>, void>({
            query: () => ({
                url: '/driver-payment/login-link',
                method: 'POST',
            }),
        }),

        getDriverPaymentStats: builder.query<TResponse<DriverPaymentStats>, void>({
            query: () => ({
                url: '/driver-payment/stats',
                method: 'GET',
            }),
            providesTags: ['DriverPaymentStats'],
        }),

        getDriverTransactions: builder.query<TPaginatedResponse<DriverTransaction>, GetTransactionDto>({
            query: (params) => ({
                url: '/driver-payment/history',
                method: 'GET',
                params,
            }),
            providesTags: ['DriverTransactions'],
        }),

        getDriverTransaction: builder.query<DetailedTransaction, string>({
            query: (id) => ({
                url: `/driver-payment/transactions/${id}`,
                method: 'GET',
            }),
            providesTags: ['DriverTransactions'],
        }),
    }),
});

export const {
    useGetPayoutStatusQuery,
    useCreateOnboardingLinkMutation,
    useGetLoginLinkMutation,
    useGetDriverPaymentStatsQuery,
    useGetDriverTransactionsQuery,
    useGetDriverTransactionQuery,
} = driverPaymentApi;
