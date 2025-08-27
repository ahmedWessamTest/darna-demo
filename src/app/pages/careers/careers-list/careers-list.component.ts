import { Component, inject, signal } from '@angular/core';
import { LanguageService } from '@core/services/lang/language.service';
import { SEOHelperService } from '@core/services/seo/seo-helper.service';
import { TranslateModule } from '@ngx-translate/core';
import { BannerComponent } from '@shared/components/banner/banner.component';
import { Banner, Seotag } from '@shared/interfaces/global-interface';
import { Subject, takeUntil } from 'rxjs';
import { HeroCareersComponent } from '../components/hero-careers/hero-careers.component';
import { Career } from '../res/career';
import { CareerService } from '../res/career.service';

@Component({
  selector: 'app-careers-list',
  imports: [HeroCareersComponent, BannerComponent, TranslateModule],
  templateUrl: './careers-list.component.html',
  styleUrl: './careers-list.component.css',
})
export class CareersListComponent {
  private careerService = inject(CareerService);
  private currentLang = inject(LanguageService).getLanguage();
  private seoHelper = inject(SEOHelperService);

  careerData = signal<Career[]>([]);
  bannerData = signal<Banner>({} as Banner);
  seotag = signal<Seotag>({} as Seotag);
  isLoading = signal(true);

  destroy$ = new Subject<void>();

  ngOnDestroy(): void {
    this.destroy$.next();
    this.destroy$.complete();
  }

  ngOnInit(): void {
    this.currentLang.pipe(takeUntil(this.destroy$)).subscribe((lang) => {
      this.isLoading.set(true);
      this.careerService.getCareers(lang).subscribe({
        next: (res) => {
          console.log('res', res);
          this.careerData.set(res.careers);
          this.bannerData.set(res.banner);
          this.isLoading.set(false);
          this.seoHelper.updatePageSEO(res.seotag);
        },
        error: (error) => {
          console.error('Error fetching careers:', error);
          this.careerData.set([]);
          this.isLoading.set(false);
        },
      });
    });
  }
}
