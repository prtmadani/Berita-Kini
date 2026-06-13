// src/app/components/news-card/news-card.component.ts
import { Component, Input } from '@angular/core';
import { NewsPost } from '../../models/news.model';

@Component({
  selector: 'app-news-card',
  templateUrl: './news-card.component.html',
})
export class NewsCardComponent {
  @Input() post!: NewsPost;
  @Input() category = 'Nasional';
  @Input() variant: 'grid' | 'list' = 'grid';

  /**
   * Konversi label tampilan → slug API
   * "Gaya Hidup" → "gaya-hidup" (BUKAN "gaya hidup")
   */
  get categorySlug(): string {
    const map: Record<string, string> = {
      'Gaya Hidup': 'gaya-hidup',
      'gaya hidup': 'gaya-hidup',
      'Nasional': 'nasional',
      'Internasional': 'internasional',
      'Ekonomi': 'ekonomi',
      'Olahraga': 'olahraga',
      'Teknologi': 'teknologi',
      'Hiburan': 'hiburan',
    };
    return map[this.category] ?? this.category.toLowerCase();
  }

  onImgError(event: Event): void {
    const img = event.target as HTMLImageElement;
    img.src = 'https://placehold.co/400x250/e2e8f0/94a3b8?text=Berita+Kini';
  }
}
