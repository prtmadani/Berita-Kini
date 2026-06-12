// src/app/components/footer/footer.component.ts
import { Component } from '@angular/core';
import { NAV_CATEGORIES, NavCategory } from '../../models/news.model';

@Component({
  selector: 'app-footer',
  templateUrl: './footer.component.html',
})
export class FooterComponent {
  navLinks: NavCategory[] = NAV_CATEGORIES.filter(n => n.slug !== 'beranda');
  email = '';
  year = new Date().getFullYear();

  onSubscribe(): void {
    if (!this.email.trim()) return;
    alert(`Terima kasih! ${this.email} berhasil berlangganan.`);
    this.email = '';
  }
}
