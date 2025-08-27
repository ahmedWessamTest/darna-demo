import { Component, inject, signal } from '@angular/core';
import { ActivatedRoute } from '@angular/router';
import { SafeHtmlPipe } from '@core/pipes/safe-html.pipe';
import { LanguageService } from '@core/services/lang/language.service';
import { SEOHelperService } from '@core/services/seo/seo-helper.service';
import { TranslateModule } from '@ngx-translate/core';
import { BannerComponent } from '@shared/components/banner/banner.component';
import { ContactUsSkeletonComponent } from '@shared/components/skeleton/contact-us-skeleton/contact-us-skeleton.component';
import { Banner, Seotag } from '@shared/interfaces/global-interface';
import { Subject, takeUntil } from 'rxjs';
import { CareerDetails } from '../res/career';
import { CareerService } from '../res/career.service';
import { CarrerFormComponent } from './components/carrer-form/carrer-form.component';

@Component({
  selector: 'app-career',
  imports: [
    CarrerFormComponent,
    ContactUsSkeletonComponent,
    BannerComponent,
    TranslateModule,
    SafeHtmlPipe,
  ],
  templateUrl: './career.component.html',
  styleUrl: './career.component.css',
})
export class CareerComponent {
  private careerService = inject(CareerService);

  private currentLang = inject(LanguageService).getLanguage();

  private route = inject(ActivatedRoute);

  careerData = signal<CareerDetails>({} as CareerDetails);

  bannerData = signal<Banner>({} as Banner);

  seotag = signal<Seotag>({} as Seotag);

  destroy$ = new Subject<void>();

  private seoHelper = inject(SEOHelperService);

  get careerId(): string {
    return this.route.snapshot.params['id'];
  }

  ngOnDestroy(): void {
    this.destroy$.next();
    this.destroy$.complete();
  }

  ngOnInit(): void {
    this.currentLang.pipe(takeUntil(this.destroy$)).subscribe((lang) => {
      this.getCareerDetails(lang, this.careerId);
    });
  }
  private getCareerDetails(lang: string, id: string) {
    this.careerService.getCareerDetails(lang, id).subscribe((res) => {
      this.careerData.set(res.career);
      this.bannerData.set(res.banner);
      if (res?.seotag) {
        this.seotag.set(res.seotag);
        this.updateSEO(res.seotag, res.career);
      } else {
        // Fallback to default SEO when no backend data
        this.seoHelper.updateSEOWithFallback();
      }
    });
  }

  private updateSEO(seoData: Seotag, career: CareerDetails): void {
    this.seoHelper.updateBlogSEO(seoData, {
      title: career.meta_title,
      content: career.meta_text,
      image: undefined,
      author: 'دارنا',
    });
  }
}
