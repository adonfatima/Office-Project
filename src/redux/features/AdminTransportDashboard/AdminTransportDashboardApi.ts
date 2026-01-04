/* eslint-disable @typescript-eslint/no-unused-vars */
import { baseApi } from '@/redux/hooks/baseApi';
import { 
  TransportGraphResponse, 
  OperationalOverviewResponse,
  TimeFilter 
} from '@/redux/types/AdminTransportDashboardtypes';

export const adminTransportDashboardApi = baseApi.injectEndpoints({
  endpoints: (builder) => ({
    // Get Transport Graph Data
    getTransportGraph: builder.query<TransportGraphResponse, { filter: TimeFilter }>({
      query: ({ filter }) => ({
        url: '/stats/admin/stats/graph',
        method: 'GET',
        params: { filter },
      }),
      providesTags: ['AdminStats'],
      transformResponse: (response: TransportGraphResponse) => response,
    }),

    // Get Operational Overview Data
    getOperationalOverview: builder.query<OperationalOverviewResponse, { filter: TimeFilter }>({
      query: ({ filter }) => ({
        url: '/stats/admin/stats/overview',
        method: 'GET',
        params: { filter },
      }),
      providesTags: ['AdminStats'],
      transformResponse: (response: OperationalOverviewResponse) => response,
    }),

    // Get Combined Dashboard Data
    getAdminTransportDashboard: builder.query<
      {
        transportGraph: TransportGraphResponse['data'];
        operationalOverview: OperationalOverviewResponse['data'];
      },
      { filter: TimeFilter }
    >({
      async queryFn({ filter }, _api, _extraOptions, baseQuery) {
        try {
          const [transportGraphResult, operationalOverviewResult] = await Promise.all([
            baseQuery({
              url: '/stats/admin/stats/graph',
              method: 'GET',
              params: { filter },
            }),
            baseQuery({
              url: '/stats/admin/stats/overview',
              method: 'GET',
              params: { filter },
            }),
          ]);

          if (transportGraphResult.error || operationalOverviewResult.error) {
            return {
              error: {
                status: 'FETCH_ERROR',
                error: 'Failed to fetch dashboard data',
              },
            };
          }

          const transportGraphData = transportGraphResult.data as TransportGraphResponse;
          const operationalOverviewData = operationalOverviewResult.data as OperationalOverviewResponse;

          return {
            data: {
              transportGraph: transportGraphData.data,
              operationalOverview: operationalOverviewData.data,
            },
          };
        } catch (error) {
          return {
            error: {
              status: 'FETCH_ERROR',
              error: 'Failed to fetch dashboard data',
            },
          };
        }
      },
      providesTags: ['AdminStats'],
    }),
  }),
  overrideExisting: false,
});

export const {
  useGetTransportGraphQuery,
  useGetOperationalOverviewQuery,
  useGetAdminTransportDashboardQuery,
  useLazyGetTransportGraphQuery,
  useLazyGetOperationalOverviewQuery,
  useLazyGetAdminTransportDashboardQuery,
} = adminTransportDashboardApi;