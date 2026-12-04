import axios from 'axios';

const API_URL = process.env.NEXT_PUBLIC_API_URL || 'http://localhost:3000';

export const api = axios.create({
  baseURL: API_URL,
  headers: {
    'Content-Type': 'application/json',
  },
});

// Request interceptor to add auth token
api.interceptors.request.use(
  (config) => {
    if (typeof window !== 'undefined') {
      const token = localStorage.getItem('token');
      if (token) {
        config.headers.Authorization = `Bearer ${token}`;
      }
    }
    return config;
  },
  (error) => Promise.reject(error)
);

// Response interceptor for error handling
api.interceptors.response.use(
  (response) => response,
  (error) => {
    // Only redirect to login on 401 if we're not already on the login page
    // and if the request was actually sent (not aborted)
    if (error.response?.status === 401 && error.code !== 'ECONNABORTED') {
      if (typeof window !== 'undefined' && !window.location.pathname.includes('/login')) {
        console.error('401 Unauthorized - redirecting to login');
        localStorage.removeItem('token');
        localStorage.removeItem('user');
        window.location.href = '/login';
      }
    }
    return Promise.reject(error);
  }
);

// Auth APIs
export const authAPI = {
  register: (data: any) => api.post('/auth/register', data),
  login: (data: any) => api.post('/auth/login', data),
  logout: () => api.post('/auth/logout'),
  me: () => api.get('/auth/me'),
};

// Tenancy APIs
export const tenancyAPI = {
  createTenant: (data: any) => api.post('/tenancy/tenants', data),
  getTenants: () => api.get('/tenancy/tenants'),
  getTenant: (id: string) => api.get(`/tenancy/tenants/${id}`),
  updateTenant: (id: string, data: any) => api.patch(`/tenancy/tenants/${id}`, data),
  
  createSchool: (data: any) => api.post('/tenancy/schools', data),
  getSchools: (tenantId?: string) => api.get('/tenancy/schools', { params: { tenantId } }),
  getSchool: (id: string) => api.get(`/tenancy/schools/${id}`),
  updateSchool: (id: string, data: any) => api.patch(`/tenancy/schools/${id}`, data),
  
  createSubscription: (data: any) => api.post('/tenancy/subscriptions', data),
  getSubscriptions: (tenantId?: string) => api.get('/tenancy/subscriptions', { params: { tenantId } }),
};

// Academics APIs
export const academicsAPI = {
  createAcademicYear: (data: any) => api.post('/academics/academic-years', data),
  getAcademicYears: (schoolId?: string) => api.get('/academics/academic-years', { params: { schoolId } }),
  
  createClass: (data: any) => api.post('/academics/classes', data),
  getClasses: (academicYearId?: string) => api.get('/academics/classes', { params: { academicYearId } }),
  
  createSubject: (data: any) => api.post('/academics/subjects', data),
  getSubjects: (classId?: string) => api.get('/academics/subjects', { params: { classId } }),
};

// Finance APIs
export const financeAPI = {
  createFeeStructure: (data: any) => api.post('/finance/fee-structures', data),
  getFeeStructures: (classId?: string) => api.get('/finance/fee-structures', { params: { classId } }),
  
  createPayment: (data: any) => api.post('/finance/payments', data),
  getPayments: (studentId?: string) => api.get('/finance/payments', { params: { studentId } }),
};

export default api;










