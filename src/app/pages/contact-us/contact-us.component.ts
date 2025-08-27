import { Component, computed, inject, signal } from '@angular/core';
import { LanguageService } from '@core/services/lang/language.service';
import { SEOHelperService } from '@core/services/seo/seo-helper.service';
import { TranslateModule } from '@ngx-translate/core';
import { BannerComponent } from '@shared/components/banner/banner.component';
import { ContactUsSkeletonComponent } from '@shared/components/skeleton/contact-us-skeleton/contact-us-skeleton.component';
import { Seotag } from '@shared/interfaces/global-interface';
import { Subject, takeUntil } from 'rxjs';
import { ContactFormComponent } from '../home/components/contact-form/contact-form.component';
import { IContactUsData } from './res/contact-us';
import { ContactUsService } from './res/contact-us.service';

@Component({
  selector: 'app-contact-us',
  standalone: true,
  imports: [
    BannerComponent,
    ContactFormComponent,
    ContactUsSkeletonComponent,
    TranslateModule,
  ],
  templateUrl: './contact-us.component.html',
  styleUrl: './contact-us.component.css',
})
export class ContactUsComponent {
  private readonly contactUsService = inject(ContactUsService);

  private readonly languageService = inject(LanguageService);

  private seoHelper = inject(SEOHelperService);

  contactUsData = signal<IContactUsData | null>(null);

  currentLanguage = signal<string>('ar');

  isLoading = signal<boolean>(true);

  hasContactData = computed(() => !!this.contactUsData()?.contact);

  bannerData = computed(() => this.contactUsData()?.banner);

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
        this.currentLanguage.set(lang);
        this.isLoading.set(true);

        this.contactUsService.getContactUsData(lang).subscribe({
          next: (data) => {
            this.contactUsData.set(data);
            this.isLoading.set(false);
            if (data?.seotag) {
              this.seotag.set(data.seotag);
              this.seoHelper.updatePageSEO(data.seotag);
            } else {
              this.seoHelper.updateSEOWithFallback();
            }
          },
          error: (error) => {
            console.error('Error fetching contact us data:', error);
            this.isLoading.set(false);
          },
        });
      });
  }
  iframeLoaded(loader: any, mapFrame: HTMLElement) {
    loader.classList.add('hidden');
    mapFrame.classList.remove('hidden');
  }
}
