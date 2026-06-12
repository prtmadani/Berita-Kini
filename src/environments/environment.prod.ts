// src/environments/environment.prod.ts
export const environment = {
  production: true,
  // Saat production (sudah deploy): langsung ke Vercel, TIDAK pakai proxy
  apiBase: 'https://berita-indo-api-next.vercel.app/api/v1',
  // Ganti ke baris ini jika /api/v1 tidak bekerja:
  // apiBase: 'https://berita-indo-api-next.vercel.app/v1',
};
