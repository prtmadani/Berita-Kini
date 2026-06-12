// src/app/pages/category/category.component.ts
import { Component, OnInit } from '@angular/core';
import { ActivatedRoute } from '@angular/router';
import { NewsService } from '../../services/news.service';
import { NewsPost } from '../../models/news.model';

@Component({
  selector: 'app-category',
  templateUrl: './category.component.html',
})
export class CategoryComponent implements OnInit {
  posts: NewsPost[] = [];
  pagedPosts: NewsPost[] = [];
  slug = '';
  isLoading = true;
  currentPage = 1;
  pageSize = 10;
  totalPages = 1;

  constructor(
    private route: ActivatedRoute,
    private newsService: NewsService
  ) { }

  ngOnInit(): void {
    this.route.paramMap.subscribe((params) => {
      this.slug = params.get('slug') || 'nasional';
      this.currentPage = 1;
      this.loadNews();
    });
  }

  loadNews(): void {
    this.isLoading = true;
    this.newsService.getNewsByCategory(this.slug).subscribe({
      next: (posts: NewsPost[]) => {
        this.posts = posts;
        this.totalPages = Math.max(1, Math.ceil(posts.length / this.pageSize));
        this.updatePage();
        this.isLoading = false;
      },
      error: () => { this.isLoading = false; },
    });
  }

  updatePage(): void {
    const start = (this.currentPage - 1) * this.pageSize;
    this.pagedPosts = this.posts.slice(start, start + this.pageSize);
  }

  goToPage(p: number): void {
    if (p < 1 || p > this.totalPages) return;
    this.currentPage = p;
    this.updatePage();
    window.scrollTo(0, 0);
  }

  get pages(): number[] {
    return Array.from({ length: this.totalPages }, (_, i) => i + 1);
  }

  // ✅ Label sesuai slug CNN (gaya-hidup → Gaya Hidup)
  get categoryLabel(): string {
    const map: Record<string, string> = {
      'nasional': 'Nasional',
      'internasional': 'Internasional',
      'ekonomi': 'Ekonomi',
      'olahraga': 'Olahraga',
      'teknologi': 'Teknologi',
      'hiburan': 'Hiburan',
      'gaya-hidup': 'Gaya Hidup',
    };
    return map[this.slug] ?? this.slug;
  }
}
