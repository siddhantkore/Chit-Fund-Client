export const API_BASE_URL =
  import.meta.env.VITE_API_BASE_URL ??
  // By default, point to the backend's /api root so we can call /api/chit/**
  '/api'


