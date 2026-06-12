// src/app/components/hero/hero.component.ts
import { Component, Input, OnDestroy, OnInit } from '@angular/core';
import { NewsPost } from '../../models/news.model';

@Component({
  selector: 'app-hero',
  templateUrl: './hero.component.html',
})
export class HeroComponent implements OnInit, OnDestroy {

  @Input() posts: NewsPost[] = [];

  activeIndex = 0;
  private autoTimer: any;

  ngOnInit(): void {
    this.startAutoSlide();
  }

  ngOnDestroy(): void {
    clearInterval(this.autoTimer);
  }

  startAutoSlide(): void {
    this.autoTimer = setInterval(() => {

      if (this.posts.length > 0) {
        this.activeIndex =
          (this.activeIndex + 1) % this.posts.length;
      }

    }, 5000);
  }

  goTo(index: number): void {
    this.activeIndex = index;

    clearInterval(this.autoTimer);

    this.startAutoSlide();
  }

  prev(): void {

    this.goTo(
      this.activeIndex === 0
        ? this.posts.length - 1
        : this.activeIndex - 1
    );
  }

  next(): void {
    this.goTo(
      (this.activeIndex + 1) % this.posts.length
    );
  }

  get current(): NewsPost | null {
    return this.posts[this.activeIndex] ?? null;
  }
}
