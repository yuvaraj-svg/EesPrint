import axios from 'axios'

const API = axios.create({
  baseURL: 'http://localhost:5000/api',
})

// Automatically attach token to every request
API.interceptors.request.use((req) => {
  const user = JSON.parse(localStorage.getItem('eesprint_user'))
  if (user?.token) {
    req.headers.Authorization = `Bearer ${user.token}`
  }
  return req
})

// Auth
export const signupAPI = (data) => API.post('/auth/signup', data)
export const loginAPI  = (data) => API.post('/auth/login', data)

// User requests
export const createRequestAPI = (data) => API.post('/requests/create', data, {
  headers: { 'Content-Type': 'multipart/form-data' }
})
export const getMyRequestsAPI  = ()     => API.get('/requests/my-requests')
export const getRequestByIdAPI = (id)   => API.get(`/requests/${id}`)

// Admin
export const getAllRequestsAPI  = ()         => API.get('/admin/requests')
export const getAdminRequestAPI = (id)       => API.get(`/admin/requests/${id}`)
export const editRequestAPI     = (id, data) => API.put(`/admin/requests/${id}/edit`, data)
export const updateStatusAPI    = (id, data) => API.put(`/admin/requests/${id}/status`, data)
export const getSignedFileUrlAPI = (id) => API.get(`/admin/requests/${id}/fileurl`)