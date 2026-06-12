// src/app/pages/detail/detail.module.ts
import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule } from '@angular/router';
import { DetailComponent } from './detail.component';
import { SharedModule } from '../../shared/shared.module';

@NgModule({
  declarations: [DetailComponent],
  imports: [
    CommonModule,
    SharedModule,
    RouterModule.forChild([{ path: '', component: DetailComponent }]),
  ],
})
export class DetailModule { }
