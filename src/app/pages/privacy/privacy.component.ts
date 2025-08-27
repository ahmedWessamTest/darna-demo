import { Component, inject, signal } from '@angular/core';
import { SafeHtmlPipe } from '@core/pipes/safe-html.pipe';
import { LanguageService } from '@core/services/lang/language.service';
import { SEOHelperService } from '@core/services/seo/seo-helper.service';
import { TranslateModule } from '@ngx-translate/core';
import { BannerComponent } from '@shared/components/banner/banner.component';
import { Banner, Seotag } from '@shared/interfaces/global-interface';
import { Subject, takeUntil } from 'rxjs';
import { PrivacyPolicy } from './res/privacy';
import { PrivacyService } from './res/privacy.service';

@Component({
  selector: 'app-privacy',
  imports: [TranslateModule, BannerComponent, SafeHtmlPipe, TranslateModule],
  templateUrl: './privacy.component.html',
  styleUrl: './privacy.component.css',
})
export class PrivacyComponent {
  private privacyService = inject(PrivacyService);
  private seoHelper = inject(SEOHelperService);
  languageService = inject(LanguageService);

  privacy = signal<PrivacyPolicy>({} as PrivacyPolicy);

  banner = signal<Banner>({} as Banner);

  seotag = signal<Seotag>({} as Seotag);

  destroy$ = new Subject<void>();

  ngOnDestroy(): void {
    this.destroy$.next();
    this.destroy$.complete();
  }

  ngOnInit(): void {
    this.languageService
      .getLanguage()
      .pipe(takeUntil(this.destroy$))
      .subscribe((lang) => {
        this.privacyService.getPrivacyPolicy(lang).subscribe((data) => {
          this.privacy.set(data);
          this.banner.set(data.banner);
          // Handle SEO
          if (data?.seotag) {
            this.seotag.set(data.seotag);
            this.seoHelper.updatePageSEO(data.seotag);
          } else {
            this.seoHelper.updateSEOWithFallback();
          }
        });
      });
  }
}
