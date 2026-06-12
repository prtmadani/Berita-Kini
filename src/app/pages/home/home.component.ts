// src/app/pages/home/home.component.ts

import {
  Component,
  OnInit,
  OnDestroy
} from '@angular/core';

import { NewsService } from '../../services/news.service';
import { NewsPost } from '../../models/news.model';

@Component({
  selector: 'app-home',
  templateUrl: './home.component.html',
})
export class HomeComponent implements OnInit, OnDestroy {

  // =========================
  // HERO SLIDER
  // =========================
  headlinePosts: NewsPost[] = [];

  // =========================
  // POPULAR NEWS
  // =========================
  popularPosts: NewsPost[] = [];

  // =========================
  // RECOMMENDED NEWS
  // =========================
  allRecommended: NewsPost[] = [];
  recommendedPosts: NewsPost[] = [];

  // =========================
  // BANNER SLIDER
  // =========================
  bannerNewsList: NewsPost[] = [];
  currentBannerIndex = 0;

  // =========================
  // AUTO SLIDE
  // =========================
  autoSlideInterval: any;

  // =========================
  // UI STATE
  // =========================
  loading = true;

  // =========================
  // SEARCH
  // =========================
  searchKeyword = '';

  // =========================
  // PAGINATION
  // =========================
  currentPage = 1;
  pageSize = 8;
  totalPages = 1;

  constructor(
    private newsService: NewsService
  ) { }

  // =========================
  // INIT
  // =========================
  ngOnInit(): void {

    this.loadNews();
  }

  // =========================
  // DESTROY
  // =========================
  ngOnDestroy(): void {

    clearInterval(this.autoSlideInterval);
  }

  // =========================
  // LOAD ALL NEWS
  // =========================
  loadNews(): void {

    this.loading = true;

    // =========================
    // LATEST NEWS
    // =========================
    this.newsService.getLatestNews().subscribe({

      next: (res) => {

        const posts = res.data || [];

        // HERO
        this.headlinePosts = posts.slice(0, 5);

        // RECOMMENDATION
        this.allRecommended = posts.slice(5);

        // PAGINATION
        this.totalPages = Math.max(
          1,
          Math.ceil(
            this.allRecommended.length
            / this.pageSize
          )
        );

        this.updatePagination();

        this.loading = false;
      },

      error: (err) => {

        console.error(
          'Latest news error:',
          err
        );

        this.loading = false;
      }
    });

    // =========================
    // TOP NEWS
    // =========================
    this.newsService.getTopNews().subscribe({

      next: (res) => {

        const posts = res.data || [];

        this.popularPosts =
          posts.slice(0, 3);

        // fallback
        if (
          this.popularPosts.length === 0
        ) {

          this.popularPosts =
            this.headlinePosts.slice(0, 3);
        }
      },

      error: () => {

        this.popularPosts =
          this.headlinePosts.slice(0, 3);
      }
    });

    // =========================
    // ENTERTAINMENT BANNER
    // =========================
    this.newsService
      .getEntertainmentNews()
      .subscribe({

        next: (res) => {

          this.bannerNewsList =
            res.data?.slice(0, 5) || [];

          // start slider
          if (
            this.bannerNewsList.length > 0
          ) {

            this.startAutoSlide();
          }
        },

        error: (err) => {

          console.error(
            'Entertainment news error:',
            err
          );
        }
      });
  }

  // =========================
  // AUTO SLIDE
  // =========================
  startAutoSlide(): void {

    // clear old interval
    clearInterval(this.autoSlideInterval);

    this.autoSlideInterval =
      setInterval(() => {

        this.nextBanner();

      }, 5000);
  }

  // =========================
  // CURRENT BANNER
  // =========================
  get bannerNews(): NewsPost | null {

    return (
      this.bannerNewsList[
      this.currentBannerIndex
      ] || null
    );
  }

  // =========================
  // NEXT BANNER
  // =========================
  nextBanner(): void {

    if (
      this.bannerNewsList.length === 0
    ) return;

    this.currentBannerIndex =
      (
        this.currentBannerIndex + 1
      )
      %
      this.bannerNewsList.length;
  }

  // =========================
  // PREVIOUS BANNER
  // =========================
  prevBanner(): void {

    if (
      this.bannerNewsList.length === 0
    ) return;

    this.currentBannerIndex =
      (
        this.currentBannerIndex - 1
        + this.bannerNewsList.length
      )
      %
      this.bannerNewsList.length;
  }

  // =========================
  // UPDATE PAGINATION
  // =========================
  updatePagination(): void {

    const start =
      (
        this.currentPage - 1
      )
      * this.pageSize;

    this.recommendedPosts =
      this.allRecommended.slice(
        start,
        start + this.pageSize
      );
  }

  // =========================
  // GO TO PAGE
  // =========================
  goToPage(page: number): void {

    if (
      page < 1 ||
      page > this.totalPages
    ) return;

    this.currentPage = page;

    this.updatePagination();

    window.scrollTo({
      top: 0,
      behavior: 'smooth'
    });
  }

  // =========================
  // SEARCH
  // =========================
  onSearch(): void {

    const keyword =
      this.searchKeyword
        .trim()
        .toLowerCase();

    // reset
    if (!keyword) {

      this.loadNews();

      return;
    }

    this.allRecommended =
      [
        ...this.headlinePosts,
        ...this.allRecommended
      ]
        .filter((item) =>

          item.title
            .toLowerCase()
            .includes(keyword)
        );

    this.totalPages = Math.max(
      1,
      Math.ceil(
        this.allRecommended.length
        / this.pageSize
      )
    );

    this.currentPage = 1;

    this.updatePagination();
  }

  // =========================
  // PAGINATION BUTTONS
  // =========================
  get visiblePages(): number[] {

    const total =
      this.totalPages;

    const cur =
      this.currentPage;

    const pages: number[] = [];

    if (total <= 7) {

      for (
        let i = 1;
        i <= total;
        i++
      ) {

        pages.push(i);
      }

      return pages;
    }

    pages.push(1);

    if (cur > 3) {

      pages.push(-1);
    }

    for (
      let i = Math.max(2, cur - 1);
      i <= Math.min(total - 1, cur + 1);
      i++
    ) {

      pages.push(i);
    }

    if (cur < total - 2) {

      pages.push(-1);
    }

    pages.push(total);

    return pages;
  }
}
