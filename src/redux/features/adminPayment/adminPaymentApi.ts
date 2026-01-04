import { baseApi } from '../../hooks/baseApi';
import {
    ComplexityFee,
    ComplexityType,
    DetailedTransaction,
    GetTransactionDto,
    PaymentSettings,
    PaymentStats,
    PricingRule,
    UpdateComplexityFeeDto,
    UpdatePaymentSettingsDto,
    UpdatePricingRuleDto,
} from '../../types/adminPayment.type';
import { TPaginatedResponse, TResponse } from '../../types/common'; // Assuming common types exist, otherwise adjust

export const adminPaymentApi = baseApi.injectEndpoints({
    endpoints: (builder) => ({
        getSettings: builder.query<TResponse<PaymentSettings>, void>({
            query: () => ({
                url: '/admin-payment/settings',
                method: 'GET',
            }),
            providesTags: ['AdminPaymentSettings'],
        }),

        updateSettings: builder.mutation<
            TResponse<PaymentSettings>,
            UpdatePaymentSettingsDto
        >({
            query: (data) => ({
                url: '/admin-payment/settings',
                method: 'PATCH',
                body: data,
            }),
            invalidatesTags: ['AdminPaymentSettings'],
        }),

        getCurrentPricingRule: builder.query<TResponse<PricingRule>, void>({
            query: () => ({
                url: '/admin-payment/pricing-rules/current',
                method: 'GET',
            }),
            providesTags: ['PricingRule'],
        }),

        createPricingRule: builder.mutation<
            TResponse<PricingRule>,
            UpdatePricingRuleDto
        >({
            query: (data) => ({
                url: '/admin-payment/pricing-rules',
                method: 'POST',
                body: data,
            }),
            invalidatesTags: ['PricingRule'],
        }),

        getComplexityFees: builder.query<TResponse<ComplexityFee[]>, void>({
            query: () => ({
                url: '/admin-payment/complexity-fees',
                method: 'GET',
            }),
            providesTags: ['ComplexityFee'],
        }),

        updateComplexityFee: builder.mutation<
            TResponse<ComplexityFee>,
            { type: ComplexityType; data: UpdateComplexityFeeDto }
        >({
            query: ({ type, data }) => ({
                url: `/admin-payment/complexity-fees?type=${type}`,
                method: 'PATCH',
                body: data,
            }),
            invalidatesTags: ['ComplexityFee'],
        }),

        getTransactions: builder.query<
            TPaginatedResponse<DetailedTransaction>,
            GetTransactionDto
        >({
            query: (params) => ({
                url: '/admin-payment/transactions',
                method: 'GET',
                params,
            }),
            providesTags: ['Transactions'],
        }),

        getTransactionForPayment: builder.query<DetailedTransaction, string>({
            query: (id) => ({
                url: `/admin-payment/transactions/${id}`,
                method: 'GET',
            }),
        }),

        getPaymentStats: builder.query<TResponse<PaymentStats>, void>({
            query: () => ({
                url: '/admin-payment/stats',
                method: 'GET',
            }),
            providesTags: ['PaymentStats', 'Transactions'],
        }),

        toggleHoldTransaction: builder.mutation<
            TResponse<DetailedTransaction>,
            string
        >({
            query: (id) => ({
                url: `/admin-payment/transactions/${id}/hold`,
                method: 'PATCH',
            }),
            invalidatesTags: ['Transactions', 'PaymentStats'],
        }),

        triggerSettlement: builder.mutation<TResponse<any>, void>({
            query: () => ({
                url: '/admin-payment/settlement',
                method: 'POST',
            }),
            invalidatesTags: ['Transactions', 'PaymentStats'],
        }),
    }),
});

export const {
    useGetSettingsQuery,
    useUpdateSettingsMutation,
    useGetCurrentPricingRuleQuery,
    useCreatePricingRuleMutation,
    useGetComplexityFeesQuery,
    useUpdateComplexityFeeMutation,
    useGetTransactionsQuery,
    useGetTransactionForPaymentQuery,
    useGetPaymentStatsQuery,
    useToggleHoldTransactionMutation,
    useTriggerSettlementMutation,
} = adminPaymentApi;
