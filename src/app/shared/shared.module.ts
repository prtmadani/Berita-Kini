// src/app/shared/shared.module.ts
import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule } from '@angular/router';
import { FormsModule } from '@angular/forms';

import { HeroComponent } from '../components/hero/hero.component';
import { NewsCardComponent } from '../components/news-card/news-card.component';
import { PopularNewsComponent } from '../components/popular-news/popular-news.component';

import { TruncatePipe } from '../pipes/truncate.pipe';
import { IndoDatePipe } from '../pipes/indo-date.pipe';

@NgModule({
  declarations: [
    HeroComponent,
    NewsCardComponent,
    PopularNewsComponent,
    TruncatePipe,
    IndoDatePipe,
  ],

  imports: [
    CommonModule,
    RouterModule,
    FormsModule,
  ],

  exports: [
    HeroComponent,
    NewsCardComponent,
    PopularNewsComponent,
    TruncatePipe,
    IndoDatePipe,
    CommonModule,
    RouterModule,
    FormsModule,
  ],
})
export class SharedModule { }
