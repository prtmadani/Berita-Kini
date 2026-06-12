// src/environments/environment.ts
export const environment = {
  production: false,
  // Saat development: pakai proxy Angular (/api-news → Vercel)
  apiBase: '/api-news/api',
  // Ganti ke baris ini jika /api/v1 tidak bekerja:
  // apiBase: '/api-news/v1',
};
