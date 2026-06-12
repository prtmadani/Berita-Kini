// src/app/app.module.ts
import { NgModule } from '@angular/core';
import { BrowserModule } from '@angular/platform-browser';
import { HttpClientModule } from '@angular/common/http';
import { FormsModule } from '@angular/forms';

import { AppRoutingModule } from './app-routing.module';
import { AppComponent } from './app.component';
import { NavbarComponent } from './components/navbar/navbar.component';
import { FooterComponent } from './components/footer/footer.component';

// Catatan: TruncatePipe, IndoDatePipe, NewsCardComponent, HeroComponent,
// PopularNewsComponent ada di SharedModule (di-import tiap lazy page)

@NgModule({
  declarations: [
    AppComponent,
    NavbarComponent,  // ← di sini karena dipakai di app.component.html
    FooterComponent,  // ← di sini karena dipakai di app.component.html
  ],
  imports: [
    BrowserModule,
    HttpClientModule,  // ← WAJIB untuk HttpClient
    FormsModule,
    AppRoutingModule,
  ],
  bootstrap: [AppComponent],
})
export class AppModule { }
