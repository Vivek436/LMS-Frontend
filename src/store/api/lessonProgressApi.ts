import { baseApi } from './baseApi';

export const lessonProgressApi = baseApi.injectEndpoints({
    endpoints: (builder) => ({
        // Get all lesson progress
        getLessonProgress: builder.query({
            query: (params) => ({
                url: '/lesson-progress',
                params,
            }),
            providesTags: (result) =>
                result?.data?.data?.data
                    ? [
                        ...result.data.data.data.map(({ _id }: any) => ({ type: 'LessonProgress' as const, id: _id })),
                        { type: 'LessonProgress', id: 'LIST' },
                    ]
                    : [{ type: 'LessonProgress', id: 'LIST' }],
        }),

        // Get lesson progress by student
        getLessonProgressByStudent: builder.query({
            query: (studentId) => `/lesson-progress/student/${studentId}`,
            providesTags: (result, error, studentId) => [
                { type: 'LessonProgress', id: `STUDENT_${studentId}` },
                { type: 'LessonProgress', id: 'LIST' },
            ],
        }),

        // Get lesson progress by enrollment
        getLessonProgressByEnrollment: builder.query({
            query: (enrollmentId) => `/lesson-progress/enrollment/${enrollmentId}`,
            providesTags: (result, error, enrollmentId) => [
                { type: 'LessonProgress', id: `ENROLLMENT_${enrollmentId}` },
                { type: 'LessonProgress', id: 'LIST' },
            ],
        }),

        // Create lesson progress
        createLessonProgress: builder.mutation({
            query: (data) => ({
                url: '/lesson-progress',
                method: 'POST',
                body: data,
            }),
            invalidatesTags: (result, error, data) => [
                { type: 'LessonProgress', id: 'LIST' },
                { type: 'LessonProgress', id: `ENROLLMENT_${data.enrollmentId}` },
                { type: 'LessonProgress', id: `STUDENT_${data.studentId}` },
                { type: 'Enrollments', id: data.enrollmentId },
            ],
        }),

        // Update lesson progress
        updateLessonProgress: builder.mutation({
            query: ({ id, data }) => ({
                url: `/lesson-progress/${id}`,
                method: 'PATCH',
                body: data,
            }),
            invalidatesTags: (result, error, { id, data }) => [
                { type: 'LessonProgress', id },
                { type: 'LessonProgress', id: 'LIST' },
                ...(data?.enrollmentId ? [
                    { type: 'LessonProgress' as const, id: `ENROLLMENT_${data.enrollmentId}` },
                    { type: 'Enrollments' as const, id: data.enrollmentId },
                ] : []),
                ...(data?.studentId ? [
                    { type: 'LessonProgress' as const, id: `STUDENT_${data.studentId}` },
                ] : []),
            ],
        }),

        // Mark lesson as complete
        markLessonComplete: builder.mutation({
            query: (id) => ({
                url: `/lesson-progress/${id}/complete`,
                method: 'PATCH',
            }),
            invalidatesTags: (result, error, id) => [
                { type: 'LessonProgress', id },
                { type: 'LessonProgress', id: 'LIST' },
                { type: 'Enrollments', id: 'LIST' },
            ],
        }),
    }),
});

export const {
    useGetLessonProgressQuery,
    useGetLessonProgressByStudentQuery,
    useGetLessonProgressByEnrollmentQuery,
    useCreateLessonProgressMutation,
    useUpdateLessonProgressMutation,
    useMarkLessonCompleteMutation,
} = lessonProgressApi;
