import { Component, OnInit } from '@angular/core';
import { ActivatedRoute } from '@angular/router';
import { NewsService } from '../../services/news.service';
import { NewsPost } from '../../models/news.model';

@Component({
  selector: 'app-detail',
  templateUrl: './detail.component.html',
})
export class DetailComponent implements OnInit {

  post: any = {};

  relatedPosts: NewsPost[] = [];
  popularPosts: NewsPost[] = [];

  isLoading = true;

  category = 'nasional';
  categoryLabel = 'Nasional';

  constructor(
    private route: ActivatedRoute,
    private newsService: NewsService
  ) { }

  ngOnInit(): void {

    this.route.queryParamMap.subscribe((params) => {

      this.category = params.get('category') || 'nasional';

      this.categoryLabel =
        this.category.charAt(0).toUpperCase() +
        this.category.slice(1);

      this.post = {
        link: params.get('link') || '',
        title: params.get('title') || 'Detail Berita',
        description: params.get('description') || '',
        contentSnippet: params.get('description') || '',
        pubDate: params.get('pubDate') || '',
        image: {
          large: params.get('image'),
          small: params.get('image'),
        },
      };

      this.loadRelated();
    });
  }

  loadRelated(): void {

    this.isLoading = true;

    this.newsService.getNewsByCategory(this.category).subscribe({

      next: (posts: NewsPost[]) => {

        this.relatedPosts = posts.slice(0, 3);

        this.popularPosts = posts.slice(3, 8);

        this.isLoading = false;
      },

      error: () => {
        this.isLoading = false;
      },
    });
  }
}
