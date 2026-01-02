// API Base URL configuration
// For development: Set VITE_API_BASE_URL=http://localhost:8080 in .env file
// For production: Set VITE_API_BASE_URL to your production backend URL
// Default: Use relative path '/api' (assumes same origin or proxy configuration)
export const API_BASE_URL =
  import.meta.env.VITE_API_BASE_URL ??
  // Default to relative path - works if frontend is served from same origin as backend
  // or if a proxy is configured (e.g., in Vite config)
  '/api'


