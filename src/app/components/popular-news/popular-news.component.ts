// src/app/components/popular-news/popular-news.component.ts
import { Component, Input } from '@angular/core';
import { NewsPost } from '../../models/news.model';

@Component({
  selector: 'app-popular-news',
  templateUrl: './popular-news.component.html',
})
export class PopularNewsComponent {
  @Input() posts: NewsPost[] = [];

  onImgError(event: Event): void {
    const img = event.target as HTMLImageElement;
    img.src = 'https://placehold.co/200x120/e2e8f0/94a3b8?text=Berita';
  }
}
