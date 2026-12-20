import axios from 'axios'

const getBaseUrl = () => {
  return localStorage.getItem('masroufi_api_url') || import.meta.env.VITE_API_BASE_URL || 'http://127.0.0.1:8000/api/v1'
}

const api = axios.create({
  baseURL: getBaseUrl(),
  headers: {
    Accept: 'application/json',
    'Content-Type': 'application/json',
  },
})

// Attach dynamic baseURL and Sanctum Bearer Token on every request
api.interceptors.request.use((config) => {
  config.baseURL = getBaseUrl()
  const token = localStorage.getItem('masroufi_token')
  if (token) {
    config.headers.Authorization = `Bearer ${token}`
  }
  return config
})

export default api
