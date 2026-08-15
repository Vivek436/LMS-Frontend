import axios from 'axios';

const API_BASE_URL = process.env.NEXT_PUBLIC_API_URL || 'http://localhost:3001';

export const api = axios.create({
  baseURL: `${API_BASE_URL}/api/v1`,
  headers: {
    'Content-Type': 'application/json',
  },
});

// Add request interceptor to include token
api.interceptors.request.use(
  (config) => {
    const token = localStorage.getItem('token');
    if (token && token !== 'undefined') {
      config.headers.Authorization = `Bearer ${token}`;
    }
    return config;
  },
  (error) => {
    return Promise.reject(error);
  }
);

// Courses API
export const coursesApi = {
  getAll: (params?: any) => api.get('/courses', { params }),
  getById: (id: string) => api.get(`/courses/${id}`),
  create: (data: any) => api.post('/courses', data),
  update: (id: string, data: any) => api.patch(`/courses/${id}`, data),
  delete: (id: string) => api.delete(`/courses/${id}`),
};

// Students API
export const studentsApi = {
  getAll: (params?: any) => api.get('/students', { params }),
  getById: (id: string) => api.get(`/students/${id}`),
  create: (data: any) => api.post('/students', data),
  update: (id: string, data: any) => api.patch(`/students/${id}`, data),
  delete: (id: string) => api.delete(`/students/${id}`),
};

// Instructors API
export const instructorsApi = {
  getAll: (params?: any) => api.get('/instructors', { params }),
  getById: (id: string) => api.get(`/instructors/${id}`),
  create: (data: any) => api.post('/instructors', data),
  update: (id: string, data: any) => api.patch(`/instructors/${id}`, data),
  delete: (id: string) => api.delete(`/instructors/${id}`),
};

// Enrollments API
export const enrollmentsApi = {
  getAll: (params?: any) => api.get('/enrollments', { params }),
  getById: (id: string) => api.get(`/enrollments/${id}`),
  create: (data: any) => api.post('/enrollments', data),
  update: (id: string, data: any) => api.patch(`/enrollments/${id}`, data),
  delete: (id: string) => api.delete(`/enrollments/${id}`),
  getByStudent: (studentId: string) => api.get(`/enrollments/student/${studentId}`),
  getProgress: (id: string) => api.get(`/enrollments/${id}/progress`),
};

// Sections API
export const sectionsApi = {
  getAll: (params?: any) => api.get('/sections', { params }),
  getById: (id: string) => api.get(`/sections/${id}`),
  getByCourse: (courseId: string) => api.get(`/sections/course/${courseId}`),
  create: (data: any) => api.post('/sections', data),
  update: (id: string, data: any) => api.patch(`/sections/${id}`, data),
  delete: (id: string) => api.delete(`/sections/${id}`),
  reorder: (courseId: string, data: any) => api.patch(`/sections/course/${courseId}/reorder`, data),
};

// Lessons API
export const lessonsApi = {
  getAll: (params?: any) => api.get('/lessons', { params }),
  getById: (id: string) => api.get(`/lessons/${id}`),
  getOne: (id: string) => api.get(`/lessons/${id}`),
  getBySection: (sectionId: string) => api.get(`/lessons/section/${sectionId}`),
  create: (data: any) => api.post('/lessons', data),
  update: (id: string, data: any) => api.patch(`/lessons/${id}`, data),
  delete: (id: string) => api.delete(`/lessons/${id}`),
  reorder: (sectionId: string, data: any) => api.patch(`/lessons/section/${sectionId}/reorder`, data),
};

// Resources API
export const resourcesApi = {
  getAll: (params?: any) => api.get('/resources', { params }),
  getById: (id: string) => api.get(`/resources/${id}`),
  getByLesson: (lessonId: string) => api.get(`/resources/lesson/${lessonId}`),
  upload: (data: FormData) => api.post('/resources/upload', data, {
    headers: { 'Content-Type': 'multipart/form-data' },
  }),
  create: (data: any) => api.post('/resources', data),
  update: (id: string, data: any) => api.patch(`/resources/${id}`, data),
  delete: (id: string) => api.delete(`/resources/${id}`),
  download: (id: string) => api.get(`/resources/${id}/download`, { responseType: 'blob' }),
};

// Lesson Progress API
export const lessonProgressApi = {
  getAll: (params?: any) => api.get('/lesson-progress', { params }),
  getById: (id: string) => api.get(`/lesson-progress/${id}`),
  getByEnrollment: (enrollmentId: string) => api.get(`/lesson-progress/enrollment/${enrollmentId}`),
  create: (data: any) => api.post('/lesson-progress', data),
  update: (id: string, data: any) => api.patch(`/lesson-progress/${id}`, data),
  markComplete: (id: string) => api.patch(`/lesson-progress/${id}/complete`),
};

// Payments API
export const paymentsApi = {
  createCheckoutSession: (data: { studentId: string; courseId: string }) =>
    api.post('/payments/create-checkout-session', data),
  verifyPayment: (sessionId: string) =>
    api.post('/payments/verify-payment', { sessionId }),
  getSessionStatus: (sessionId: string) =>
    api.get('/payments/session-status', { params: { session_id: sessionId } }),
};
