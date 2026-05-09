// API Configuration
export const API_BASE_URL = 'https://allopro-backend.vercel.app';

// API Endpoints
export const API_ENDPOINTS = {
  // Auth endpoints
  LOGIN: '/api/auth/login',
  REGISTER: '/api/auth/register',
  
  // User endpoints
  USERS: '/api/users',
  USER_BY_ID: (id: string) => `/api/users/${id}`,
  
  // Booking endpoints
  BOOKINGS: '/api/bookings',
  BOOKING_BY_ID: (id: string) => `/api/bookings/${id}`,
  BOOKING_CONFIRM: '/api/bookings/confirm',
  BOOKING_SIGN_IN: '/api/bookings/sign-in',
  BOOKING_SIGN_OUT: '/api/bookings/sign-out',
  
  // Service endpoints
  SERVICES: '/api/services',
  SERVICE_BY_ID: (id: string) => `/api/services/${id}`,
  
  // Admin endpoints
  ADMIN_DISPUTES: '/api/admin/disputes',
  ADMIN_VERIFY_VENDOR: '/api/admin/vendors/verify',
  
  // Vendor search
  VENDORS: '/api/vendors',
} as const;

// Helper function to create full API URLs
export const createApiUrl = (endpoint: string): string => {
  return `${API_BASE_URL}${endpoint}`;
};