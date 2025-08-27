import {
  AsyncPipe,
  CommonModule,
  isPlatformBrowser,
  NgOptimizedImage,
} from '@angular/common';
import {
  Component,
  ElementRef,
  HostListener,
  inject,
  PLATFORM_ID,
  signal,
} from '@angular/core';
import { Router, RouterModule } from '@angular/router';
import { LanguageService } from '@core/services/lang/language.service';
import { TranslateModule } from '@ngx-translate/core';

@Component({
  selector: 'app-navbar',
  standalone: true,
  imports: [
    CommonModule,
    TranslateModule,
    RouterModule,
    AsyncPipe,
    NgOptimizedImage,
  ],
  templateUrl: './navbar.component.html',
  styleUrls: ['./navbar.component.css'],
})
export class NavbarComponent {
  // Services
  private _router = inject(Router);
  private _languageService = inject(LanguageService);
  private _platformId = inject(PLATFORM_ID);

  // Mobile menu state
  isMobileMenuOpen = signal(false);
  activeMobileSubmenu = signal<string | null>(null);
  currentLang = this._languageService.getLanguage();
  isRtl = signal(false);
  isScrolled = signal(false);
  constructor() {
    // Initialize isRtl based on current language
    this.currentLang.subscribe((lang) => {
      this.isRtl.set(lang === 'ar');
    });
    if (isPlatformBrowser(this._platformId))
      window.addEventListener('scroll', () => {
        this.isScrolled.set(window.scrollY > 100);
      });
  }

  /**
   * Toggle mobile menu open/closed state
   */
  toggleMobileMenu(): void {
    this.isMobileMenuOpen.update((isOpen) => !isOpen);
    // Close any active submenu when closing the main menu
    if (!this.isMobileMenuOpen()) {
      this.activeMobileSubmenu.set(null);
    }
  }

  /**
   * Close mobile menu
   */
  closeMobileMenu(): void {
    this.isMobileMenuOpen.set(false);
    this.activeMobileSubmenu.set(null);
  }

  /**
   * Toggle mobile submenu
   */
  toggleMobileSubmenu(submenu: string): void {
    this.activeMobileSubmenu.update((current) =>
      current === submenu ? null : submenu
    );
  }

  /* Change Language */
  changeLang(lang: string): void {
    this.performLanguageChange(lang);
  }

  /* Perform Language Change */
  private performLanguageChange(lang: string): void {
    setTimeout(() => {
      const currentUrl = this._router.url;
      this._languageService.changeLanguage(lang, currentUrl);
      this.isRtl.set(lang === 'ar');
    }, 0);
  }
  private elementRef = inject(ElementRef);
  private platformId = inject(PLATFORM_ID);

  links = ['about-us', 'projects', 'careers', 'media-center', 'contact-us'];
}
