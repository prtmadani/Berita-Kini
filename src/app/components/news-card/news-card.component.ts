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
  // 'grid' = card segiempat (rekomendasi), 'list' = horizontal (category page)
  @Input() variant: 'grid' | 'list' = 'grid';

  onImgError(event: Event): void {
    const img = event.target as HTMLImageElement;
    img.src = 'https://placehold.co/400x250/e2e8f0/94a3b8?text=Berita+Kini';
  }
}
