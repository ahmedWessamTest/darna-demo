import { isPlatformBrowser } from '@angular/common';
import { Inject, Injectable, PLATFORM_ID } from '@angular/core';
import { ActivatedRoute, NavigationEnd, Router } from '@angular/router';
import { TranslateService } from '@ngx-translate/core';
import { BehaviorSubject, filter } from 'rxjs';

@Injectable({
  providedIn: 'root',
})
export class LanguageService {
  private selectedLanguage$ = new BehaviorSubject<string>('ar');
  private isArabic$ = new BehaviorSubject<boolean>(false);

  constructor(
    private router: Router,
    private route: ActivatedRoute,
    private translate: TranslateService,

    @Inject(PLATFORM_ID) private platformId: Object
  ) {
    this.router.events
      .pipe(filter((event) => event instanceof NavigationEnd))
      .subscribe(() => {
        const routeLang =
          this.route.snapshot.firstChild?.paramMap.get('lang') || 'en';

        this.selectedLanguage$.next(routeLang);
        this.isArabic$.next(routeLang === 'ar');

        // ✅ Check if it's in browser before using `document`
        if (isPlatformBrowser(this.platformId)) {
          document.documentElement.lang = routeLang;
          document.documentElement.dir = routeLang === 'ar' ? 'rtl' : 'ltr';
        }

        this.translate.use(routeLang);

        // ✅ Removed title setting logic - individual components handle their own SEO
        // This prevents conflicts with the SEO system
      });
  }

  getLanguage() {
    return this.selectedLanguage$.asObservable();
  }

  getIsArabic() {
    return this.isArabic$.asObservable();
  }

  changeLanguage(lang: string, currentUrl: string) {
    console.log('change lang ', lang);
    console.log('currentUrl ', currentUrl);

    // Remove query parameters if they exist
    const cleanUrl = currentUrl.includes('?')
      ? currentUrl.split('?')[0]
      : currentUrl;

    // Split the URL and replace the language code
    const segments = cleanUrl.split('/');
    if (segments.length > 1) {
      segments[1] = lang;
    }

    // Navigate to the new language URL without query parameters
    this.router.navigate([segments.join('/')]);

    this.translate.use(lang);
  }
}
