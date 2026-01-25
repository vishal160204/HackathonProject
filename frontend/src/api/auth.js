import axios from 'axios';

const API_BASE_URL = 'http://127.0.0.1:8000/api/v1';

const api = axios.create({
    baseURL: API_BASE_URL,
    headers: {
        'Content-Type': 'application/json',
    },
});

// Auth API calls
export const authAPI = {
    signup: (data) => api.post('/signup', data),
    verifySignup: (data) => api.post('/verify-signup', data),
    resendOTP: (data) => api.post('/resend-signup-otp', data),
    login: (data) => api.post('/login', data),
    forgotPassword: (data) => api.post('/forgot-password', data),
    resetPassword: (data) => api.post('/reset-password', data),
};

export default api;
