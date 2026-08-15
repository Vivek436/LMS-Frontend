import { baseApi } from './baseApi';

export const statsApi = baseApi.injectEndpoints({
    endpoints: (builder) => ({
        // Get admin dashboard stats
        getAdminStats: builder.query<any, void>({
            query: () => '/courses/admin/stats',
            providesTags: [{ type: 'Stats', id: 'ADMIN' }],
        }),
    }),
});

export const {
    useGetAdminStatsQuery,
} = statsApi;
