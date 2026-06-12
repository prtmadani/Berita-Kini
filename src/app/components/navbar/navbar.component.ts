// src/app/components/navbar/navbar.component.ts
import { Component, HostListener } from '@angular/core';
import { Router } from '@angular/router';
import { NAV_CATEGORIES, NavCategory } from '../../models/news.model';

@Component({
  selector: 'app-navbar',
  templateUrl: './navbar.component.html',
})
export class NavbarComponent {
  navLinks: NavCategory[] = NAV_CATEGORIES;
  mobileOpen = false;
  isScrolled = false;

  constructor(private router: Router) { }

  @HostListener('window:scroll')
  onScroll(): void {
    this.isScrolled = window.scrollY > 10;
  }

  closeMenu(): void {
    this.mobileOpen = false;
  }

  isActive(route: string): boolean {
    return this.router.isActive(route, {
      paths: route === '/' ? 'exact' : 'subset',
      queryParams: 'ignored',
      fragment: 'ignored',
      matrixParams: 'ignored',
    });
  }
}
