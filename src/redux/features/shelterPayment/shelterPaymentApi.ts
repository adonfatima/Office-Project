import { baseApi } from '../../hooks/baseApi';
import { TPaginatedResponse, TResponse } from '../../types/common';
import { GetTransactionDto, DetailedTransaction } from '../../types/adminPayment.type';
import {
    PaymentMethodResponse,
    SetupIntentResponse,
    ShelterPaymentStats,
    ShelterTransaction
} from '../../types/shelterPayment.type';

export const shelterPaymentApi = baseApi.injectEndpoints({
    endpoints: (builder) => ({
        getShelterPayoutStatus: builder.query<TResponse<any>, void>({ // Placeholder if needed, but mainly for driver
            query: () => ({
                url: '/shelter-payment/payment-method', // Reusing this for general status check
                method: 'GET',
            }),
            providesTags: ['ShelterPaymentMethod'],
        }),

        createSetupIntent: builder.mutation<TResponse<SetupIntentResponse>, void>({
            query: () => ({
                url: '/shelter-payment/setup-intent',
                method: 'POST',
            }),
        }),

        getPaymentMethods: builder.query<TResponse<PaymentMethodResponse>, void>({
            query: () => ({
                url: '/shelter-payment/payment-method',
                method: 'GET',
            }),
            providesTags: ['ShelterPaymentMethod'],
        }),

        removePaymentMethod: builder.mutation<TResponse<any>, void>({
            query: () => ({
                url: '/shelter-payment/payment-method/remove',
                method: 'GET', // Backend uses GET for removal
            }),
            invalidatesTags: ['ShelterPaymentMethod'],
        }),

        getShelterPaymentStats: builder.query<TResponse<ShelterPaymentStats>, void>({
            query: () => ({
                url: '/shelter-payment/stats',
                method: 'GET',
            }),
            providesTags: ['ShelterPaymentStats'],
        }),

        getShelterTransactions: builder.query<TPaginatedResponse<ShelterTransaction>, GetTransactionDto>({
            query: (params) => ({
                url: '/shelter-payment/history',
                method: 'GET',
                params,
            }),
            providesTags: ['ShelterTransactions'],
        }),

        getShelterTransaction: builder.query<DetailedTransaction, string>({
            query: (id) => ({
                url: `/shelter-payment/transactions/${id}`,
                method: 'GET',
            }),
            providesTags: ['ShelterTransactions'],
        }),
    }),
});

export const {
    useCreateSetupIntentMutation,
    useGetPaymentMethodsQuery,
    useRemovePaymentMethodMutation,
    useGetShelterPaymentStatsQuery,
    useGetShelterTransactionsQuery,
    useGetShelterTransactionQuery,
} = shelterPaymentApi;
