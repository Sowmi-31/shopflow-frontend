import axios from 'axios'

const API = axios.create({
  baseURL: 'https://shopflow-4t9s.onrender.com',
})

API.interceptors.request.use((req) => {
  const token = localStorage.getItem('token')
  if (token) {
    req.headers.Authorization = `Bearer ${token}`
  }
  return req
})

export const register = (data) => API.post('/api/auth/register', data)
export const login = (data) => API.post('/api/auth/login', data)
export const getProducts = () => API.get('/api/products')
export const getProduct = (id) => API.get(`/api/products/${id}`)
export const createOrder = (data) => API.post('/api/orders', data)

export default API