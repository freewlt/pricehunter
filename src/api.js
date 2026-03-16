import axios from 'axios'

const api = axios.create({
  baseURL: '/api',
  timeout: 30000,
})

// Task API
export const triggerScrape = (keyword) => api.post('/trigger-scrape?keyword=' + (keyword || ''))
export const triggerAnalysis = (keyword) => api.post('/trigger-analysis?keyword=' + (keyword || ''))
export const getTaskStatus = (taskId) => api.get('/tasks/' + taskId)
export const listTasks = (limit = 10) => api.get('/tasks?limit=' + limit)

// Product API
export const searchProducts = (params) => api.get('/products/search', { params })
export const getProduct = (productId) => api.get('/products/' + productId)
export const getProductsByKeyword = (keyword, limit = 50) => 
  api.get('/products/by-keyword/' + keyword + '?limit=' + limit)

// Analysis API
export const getLatestAnalysis = (keyword) => api.get('/analysis/latest/' + keyword)
export const getAnalysis = (analysisId) => api.get('/analysis/' + analysisId)
export const getAnalysisHistory = (limit = 20) => api.get('/analysis/history?limit=' + limit)

// Other
export const getPlatforms = () => api.get('/platforms')
export const getStatistics = () => api.get('/statistics')

export default api
