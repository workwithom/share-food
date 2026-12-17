import axios from 'axios'

const api = axios.create({
  baseURL: import.meta.env.VITE_API_BASE_URL || 'http://localhost:8080',
  headers: { 'Content-Type': 'application/json' },
  timeout: 10000,
})

export const login = (credentials) => api.post('/api/auth/login', credentials)
export const getDonations = () => api.get('/api/donations')
export const getAvailableDonations = () => api.get('/api/donations/available')
export const createDonation = (donation) => api.post('/api/donations', donation)
export const getErrorMessage = (error) =>
  error?.response?.data?.message || error?.response?.data?.error || error?.message || 'Something went wrong. Please try again.'

export default api
