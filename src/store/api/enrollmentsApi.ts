import { baseApi } from './baseApi';

export const enrollmentsApi = baseApi.injectEndpoints({
    endpoints: (builder) => ({
        // Get all enrollments
        getEnrollments: builder.query({
            query: (params) => ({
                url: '/enrollments',
                params,
            }),
            providesTags: (result) =>
                result?.data?.data?.data
                    ? [
                        ...result.data.data.data.map(({ _id }: any) => ({ type: 'Enrollments' as const, id: _id })),
                        { type: 'Enrollments', id: 'LIST' },
                    ]
                    : [{ type: 'Enrollments', id: 'LIST' }],
        }),

        // Get single enrollment
        getEnrollment: builder.query({
            query: (id) => `/enrollments/${id}`,
            providesTags: (result, error, id) => [{ type: 'Enrollments', id }],
        }),

        // Get enrollments by student
        getEnrollmentsByStudent: builder.query({
            query: (studentId) => `/enrollments/student/${studentId}`,
            providesTags: (result, error, studentId) => [
                { type: 'Enrollments', id: `STUDENT_${studentId}` },
                { type: 'Enrollments', id: 'LIST' },
            ],
        }),

        // Get enrollment progress
        getEnrollmentProgress: builder.query({
            query: (id) => `/enrollments/${id}/progress`,
            providesTags: (result, error, id) => [
                { type: 'Enrollments', id },
                { type: 'LessonProgress', id: `ENROLLMENT_${id}` },
            ],
        }),

        // Create enrollment
        createEnrollment: builder.mutation({
            query: (data) => ({
                url: '/enrollments',
                method: 'POST',
                body: data,
            }),
            invalidatesTags: [
                { type: 'Enrollments', id: 'LIST' },
                { type: 'Stats', id: 'ADMIN' },
            ],
        }),

        // Update enrollment
        updateEnrollment: builder.mutation({
            query: ({ id, data }) => ({
                url: `/enrollments/${id}`,
                method: 'PATCH',
                body: data,
            }),
            invalidatesTags: (result, error, { id }) => [
                { type: 'Enrollments', id },
                { type: 'Enrollments', id: 'LIST' },
                // Invalidate all student enrollment caches to ensure My Learning updates
                'Enrollments',
            ],
        }),

        // Delete enrollment
        deleteEnrollment: builder.mutation({
            query: (id) => ({
                url: `/enrollments/${id}`,
                method: 'DELETE',
            }),
            invalidatesTags: [
                { type: 'Enrollments', id: 'LIST' },
                { type: 'Stats', id: 'ADMIN' },
            ],
        }),
    }),
});

export const {
    useGetEnrollmentsQuery,
    useGetEnrollmentQuery,
    useGetEnrollmentsByStudentQuery,
    useGetEnrollmentProgressQuery,
    useCreateEnrollmentMutation,
    useUpdateEnrollmentMutation,
    useDeleteEnrollmentMutation,
} = enrollmentsApi;
