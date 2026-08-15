import { baseApi } from './baseApi';

export const paymentsApi = baseApi.injectEndpoints({
    endpoints: (builder) => ({
        // Create checkout session
        createCheckoutSession: builder.mutation({
            query: (data: { studentId: string; courseId: string }) => ({
                url: '/payments/create-checkout-session',
                method: 'POST',
                body: data,
            }),
        }),

        // Verify payment
        verifyPayment: builder.mutation({
            query: (sessionId: string) => ({
                url: '/payments/verify-payment',
                method: 'POST',
                body: { sessionId },
            }),
            invalidatesTags: [
                { type: 'Enrollments', id: 'LIST' },
                { type: 'Payments', id: 'LIST' },
                { type: 'Stats', id: 'ADMIN' },
            ],
        }),

        // Get session status
        getSessionStatus: builder.query({
            query: (sessionId: string) => ({
                url: '/payments/session-status',
                params: { session_id: sessionId },
            }),
        }),
    }),
});

export const {
    useCreateCheckoutSessionMutation,
    useVerifyPaymentMutation,
    useGetSessionStatusQuery,
} = paymentsApi;
