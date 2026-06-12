// src/app/models/news.model.ts

export interface NewsImage {
  small: string;
  large: string;
}

export interface NewsPost {
  title: string;
  link: string;
  description: string;
  contentSnippet: string;
  isoDate: string;
  pubDate: string;
  image?: NewsImage;
  thumbnail?: string;
}

export interface NewsApiResponse {
  data: NewsPost[];
}

// ✅ Kategori CNN News (gaya-hidup pakai tanda hubung)
export type NewsCategory =
  | 'nasional'
  | 'internasional'
  | 'ekonomi'
  | 'olahraga'
  | 'teknologi'
  | 'hiburan'
  | 'gaya-hidup';

export interface NavCategory {
  label: string;
  slug: string;
  route: string;
}

// ✅ Route pakai slug CNN: gaya-hidup (bukan gayahidup)
export const NAV_CATEGORIES: NavCategory[] = [
  { label: 'Nasional', slug: 'nasional', route: '/category/nasional' },
  { label: 'Internasional', slug: 'internasional', route: '/category/internasional' },
  { label: 'Ekonomi', slug: 'ekonomi', route: '/category/ekonomi' },
  { label: 'Olahraga', slug: 'olahraga', route: '/category/olahraga' },
  { label: 'Teknologi', slug: 'teknologi', route: '/category/teknologi' },
  { label: 'Hiburan', slug: 'hiburan', route: '/category/hiburan' },
  { label: 'Gaya Hidup', slug: 'gaya-hidup', route: '/category/gaya-hidup' },
];
