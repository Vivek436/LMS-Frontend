import { createApi, fetchBaseQuery } from '@reduxjs/toolkit/query/react';

const API_BASE_URL = process.env.NEXT_PUBLIC_API_URL || 'http://localhost:3001';

// Base query with auth token
const baseQuery = fetchBaseQuery({
    baseUrl: `${API_BASE_URL}/api/v1`,
    prepareHeaders: (headers) => {
        const token = typeof window !== 'undefined' ? localStorage.getItem('token') : null;
        if (token && token !== 'undefined') {
            headers.set('Authorization', `Bearer ${token}`);
        }
        headers.set('Content-Type', 'application/json');
        return headers;
    },
});

// Create base API with tag types for cache invalidation
export const baseApi = createApi({
    reducerPath: 'api',
    baseQuery,
    tagTypes: [
        'Courses',
        'Students',
        'Instructors',
        'Enrollments',
        'Sections',
        'Lessons',
        'Resources',
        'LessonProgress',
        'Payments',
        'Stats',
        'User'
    ],
    endpoints: () => ({}),
});
