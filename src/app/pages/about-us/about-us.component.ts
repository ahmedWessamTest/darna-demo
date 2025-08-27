import { NgOptimizedImage } from '@angular/common';
import { Component, inject, OnDestroy, OnInit, signal } from '@angular/core';
import { imageUrl } from '@core/env/env';
import { SafeHtmlPipe } from '@core/pipes/safe-html.pipe';
import { LanguageService } from '@core/services/lang/language.service';
import { SEOHelperService } from '@core/services/seo/seo-helper.service';
import { TranslateModule } from '@ngx-translate/core';
import { BannerComponent } from '@shared/components/banner/banner.component';
import { MainPartnersSliderComponent } from '@shared/components/main-partners-slider/main-partners-slider.component';
import { ProjectAreaSkeletonComponent } from '@shared/components/skeleton/project-area-skeleton/project-area-skeleton.component';
import { Banner, Seotag } from '@shared/interfaces/global-interface';
import { Subject, takeUntil } from 'rxjs';
import { Client } from '../home/res/interfaces/home';
import { MissonVisionComponent } from './components/misson-vision/misson-vision.component';
import { About, IAboutUsData } from './res';
import { AboutUsService } from './res/about-us.service';

@Component({
  selector: 'app-about-us',
  imports: [
    MainPartnersSliderComponent,
    MissonVisionComponent,
    BannerComponent,
    TranslateModule,
    SafeHtmlPipe,
    ProjectAreaSkeletonComponent,
    NgOptimizedImage,
  ],
  templateUrl: './about-us.component.html',
  styleUrl: './about-us.component.css',
})
export class AboutUsComponent implements OnInit, OnDestroy {
  // Cleanup signal - emits when component is destroyed
  private readonly destroy$ = new Subject<void>();

  private readonly languageService = inject(LanguageService);
  private readonly seoHelper = inject(SEOHelperService);
  private readonly aboutUsService = inject(AboutUsService);

  aboutUsData: IAboutUsData = {} as IAboutUsData;
  currentLanguage: string = 'ar';
  about: About = {} as About;
  partners: Client[] = [];
  banner: Banner = {} as Banner;
  seotag = signal<Seotag>({} as Seotag);
  imageUrl = imageUrl;

  ngOnInit() {
    this.languageService
      .getLanguage()
      .pipe(takeUntil(this.destroy$))
      .subscribe((lang) => {
        console.log('Language changed to:', lang);
        this.currentLanguage = lang;
        this.loadAboutUsData(lang);
      });
  }

  ngOnDestroy() {
    this.destroy$.next();
    this.destroy$.complete();
  }

  private loadAboutUsData(lang: string) {
    this.aboutUsService
      .getAboutUsData(lang)
      .pipe(takeUntil(this.destroy$))
      .subscribe({
        next: (data) => {
          console.log('About us data loaded for language:', lang);
          this.aboutUsData = data;
          this.about = data.about;
          this.banner = data.banner;
          this.partners = data.clients;

          // Handle SEO
          if (data?.seotag) {
            this.seotag.set(data.seotag);
            this.seoHelper.updatePageSEO(data.seotag);
          } else {
            this.seoHelper.updateSEOWithFallback();
          }
        },
        error: (error) => {
          console.error('Error loading about us data:', error);
          // Handle error (show message, fallback data, etc.)
        },
      });
  }
}
