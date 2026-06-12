// src/app/services/news.service.ts
import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { forkJoin, map, catchError, of } from 'rxjs';
import { NewsApiResponse, NewsPost } from '../models/news.model';

@Injectable({ providedIn: 'root' })
export class NewsService {
  // ✅ Ganti ke CNN News
  private baseUrl = 'https://berita-indo-api-next.vercel.app/api/cnn-news';

  constructor(private http: HttpClient) { }

  /**
   * Response CNN: { message, total, data: NewsPost[] }
   * → res.data langsung array (bukan res.data.posts)
   */
  private normalizePosts(posts: any[]): NewsPost[] {
    return posts.map((item) => {
      let image = { small: '', large: '' };

      if (typeof item.image === 'string') {
        image = { small: item.image, large: item.image };
      } else if (item.image) {
        image = {
          small: item.image.small || item.image.large || '',
          large: item.image.large || item.image.small || '',
        };
      }

      return {
        title: item.title || '',
        link: item.link || '',
        description: item.description || item.contentSnippet || '',
        contentSnippet: item.contentSnippet || item.description || '',
        isoDate: item.isoDate || '',
        pubDate: item.isoDate || item.pubDate || '',
        image,
        thumbnail: image.small || image.large || '',
      };
    });
  }

  private empty(): NewsApiResponse {
    return { data: [] };
  }

  // ── Endpoint CNN News ─────────────────────────────────────────────────────

  /** Nasional → dipakai sebagai "Terbaru" / Headline */
  getLatestNews() {
    return this.http.get<any>(`${this.baseUrl}/nasional`).pipe(
      map((res) => ({ data: this.normalizePosts(res.data || []) })),
      catchError((err) => {
        console.error('[NewsService] getLatestNews error:', err.status);
        return of(this.empty());
      })
    );
  }

  /** Internasional → dipakai sebagai "Terpopuler" */
  getTopNews() {
    return this.http.get<any>(`${this.baseUrl}/internasional`).pipe(
      map((res) => ({ data: this.normalizePosts(res.data || []) })),
      catchError((err) => {
        console.error('[NewsService] getTopNews error:', err.status);
        return of(this.empty());
      })
    );
  }

  /** Gabungan untuk HomePage */
  getHomePageNews() {
    return forkJoin({
      headline: this.getLatestNews(),
      popular: this.getTopNews(),
    });
  }

  /**
   * Berita per kategori → returns NewsPost[] langsung
   * Kategori: nasional | internasional | ekonomi | olahraga | teknologi | hiburan | gaya-hidup
   */
  getNewsByCategory(category: string) {
    return this.http.get<any>(`${this.baseUrl}/${category}`).pipe(
      map((res) => this.normalizePosts(res.data || [])),
      catchError((err) => {
        console.error(`[NewsService] getNewsByCategory(${category}) error:`, err.status);
        return of([] as NewsPost[]);
      })
    );
  }

  getEntertainmentNews() {
    return this.http.get<any>(
      'https://berita-indo-api-next.vercel.app/api/cnn-news/hiburan'
    );
  }
}
