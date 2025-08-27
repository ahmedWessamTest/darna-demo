import { Component, inject, signal } from '@angular/core';
import { LanguageService } from '@core/services/lang/language.service';
import { SEOHelperService } from '@core/services/seo/seo-helper.service';
import { TranslateModule } from '@ngx-translate/core';
import { BannerComponent } from '@shared/components/banner/banner.component';
import { Banner, Seotag } from '@shared/interfaces/global-interface';
import { Subject, takeUntil } from 'rxjs';
import { ProductCardComponent } from '../components/project-card/project-card.component';
import { Daum } from '../res/interfaces';
import { ProjectsService } from '../res/services/projects.service';

@Component({
  selector: 'app-project-list',
  imports: [BannerComponent, ProductCardComponent, TranslateModule],
  templateUrl: './project-list.component.html',
  styleUrl: './project-list.component.css',
})
export class ProjectListComponent {
  private languageService = inject(LanguageService);

  private projectsService = inject(ProjectsService);

  private seoHelper = inject(SEOHelperService);

  currentLanguage: string = 'ar';

  lang = this.languageService.getLanguage().subscribe((lang) => {
    this.currentLanguage = lang;
  });

  projectList = signal<Daum[]>([]);

  seotag = signal<Seotag>({} as Seotag);

  bannerData = signal<Banner>({} as Banner);

  destroy$ = new Subject<void>();

  ngOnDestroy(): void {
    this.destroy$.next();
    this.destroy$.complete();
  }

  ngOnInit() {
    this.languageService
      .getLanguage()
      .pipe(takeUntil(this.destroy$))
      .subscribe((lang) => {
        this.projectsService.getProjects(lang).subscribe((res) => {
          this.projectList.set(res.projects.data);
          this.bannerData.set(res.banner);
          // Handle SEO
          console.log(res);
          if (res.seotag) {
            this.seotag.set(res.seotag);
            this.seoHelper.updatePageSEO(res.seotag);
          } else {
            this.seoHelper.updateSEOWithFallback();
          }
        });
      });
  }
}
