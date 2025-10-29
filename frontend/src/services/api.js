import axios from 'axios';

const API_BASE_URL = process.env.REACT_APP_API_URL || 'http://localhost:5000/api';

const api = axios.create({
  baseURL: API_BASE_URL,
  headers: {
    'Content-Type': 'application/json',
  },
});

// Crypto API
export const cryptoAPI = {
  getRecipientAddress: () => api.get('/crypto/address'),
  getEthPrice: () => api.get('/crypto/eth-price'),
};

// Payments API
export const paymentsAPI = {
  createPayment: (paymentData) => api.post('/payments', paymentData),
  getUserPayments: (userId) => api.get(`/payments/user/${userId}`),
};

// Add response interceptor for error handling
api.interceptors.response.use(
  (response) => response,
  (error) => {
    console.error('API Error:', error);
    return Promise.reject(error);
  }
);

export default api;