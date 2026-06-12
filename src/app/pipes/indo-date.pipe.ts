// src/app/pipes/indo-date.pipe.ts
import { Pipe, PipeTransform } from '@angular/core';

@Pipe({
  name: 'indoDate',
})
export class IndoDatePipe implements PipeTransform {

  transform(value?: string): string {

    if (!value) return '';

    return new Date(value).toLocaleDateString('id-ID', {
      day: 'numeric',
      month: 'long',
      year: 'numeric',
    });
  }
}
