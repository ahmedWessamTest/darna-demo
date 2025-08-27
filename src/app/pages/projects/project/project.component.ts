import { CommonModule } from '@angular/common';
import { Component, computed, inject, OnDestroy, signal } from '@angular/core';
import { ActivatedRoute } from '@angular/router';
import { imageUrl } from '@core/env/env';
import { LanguageService } from '@core/services/lang/language.service';
import { SEOHelperService } from '@core/services/seo/seo-helper.service';
import { TranslateModule } from '@ngx-translate/core';
import { BannerComponent } from '@shared/components/banner/banner.component';
import { ProjectAreaSkeletonComponent } from '@shared/components/skeleton/project-area-skeleton/project-area-skeleton.component';
import { Seotag } from '@shared/interfaces/global-interface';
import {
  Lightbox,
  LIGHTBOX_EVENT,
  LightboxConfig,
  LightboxEvent,
} from 'ngx-lightbox';
import { CarouselModule, OwlOptions } from 'ngx-owl-carousel-o';
import { Subject, Subscription, takeUntil } from 'rxjs';
import { ProjectAreaComponent } from '../components/project-area/project-area.component';
import { ProjectFormComponent } from '../components/project-form/project-form.component';
import {
  Project,
  ProjectFormFirstSite,
  ProjectFormSecondSite,
  SiteProjectImages,
} from '../res/interfaces/project';
import { ProjectsService } from '../res/services/projects.service';

@Component({
  selector: 'app-project',
  imports: [
    CommonModule,
    CarouselModule,
    BannerComponent,
    ProjectAreaComponent,
    ProjectFormComponent,
    TranslateModule,
    ProjectAreaSkeletonComponent,
  ],
  templateUrl: './project.component.html',
  styleUrl: './project.component.css',
})
export class ProjectComponent implements OnDestroy {
  private _subscription?: Subscription;

  private readonly projectsService = inject(ProjectsService);

  private readonly route = inject(ActivatedRoute);

  // Inject services using modern Angular approach
  private readonly languageService = inject(LanguageService);

  private readonly lightbox = inject(Lightbox);

  private readonly _lightboxEvent = inject(LightboxEvent);

  private readonly _lightboxConfig = inject(LightboxConfig);

  private seoHelper = inject(SEOHelperService);

  // Signal to track current language
  currentLang = signal<string>('ar');

  seotag = signal<Seotag>({} as Seotag);

  project = signal<Project>({} as Project);
  sliderImages = signal<SiteProjectImages[]>([]);
  projectFormFirstSite = signal<ProjectFormFirstSite[]>([]);
  projectFormSecondSite = signal<ProjectFormSecondSite[]>([]);

  readonly imageUrl = imageUrl;

  constructor() {
    // Configure lightbox options like in your working example
    this._lightboxConfig.fadeDuration = 0.7;
    this._lightboxConfig.resizeDuration = 0.5;
    this._lightboxConfig.fitImageInViewPort = true;
    this._lightboxConfig.positionFromTop = 20;
    this._lightboxConfig.showImageNumberLabel = true;
    this._lightboxConfig.alwaysShowNavOnTouchDevices = true;
    this._lightboxConfig.wrapAround = true;
    this._lightboxConfig.disableScrolling = true;
    this._lightboxConfig.centerVertically = true;
    this._lightboxConfig.enableTransition = true;
    this._lightboxConfig.showZoom = true;
    this._lightboxConfig.showRotate = false;
    this._lightboxConfig.showDownloadButton = false;
    this._lightboxConfig.albumLabel = 'Image %1 of %2';
  }

  getIdFromPath() {
    return this.route.snapshot.params['slug'];
  }

  destroy$ = new Subject<void>();

  ngOnInit() {
    this.languageService
      .getLanguage()
      .pipe(takeUntil(this.destroy$))
      .subscribe((lang) => {
        this.projectsService
          .getProject(lang, this.getIdFromPath())
          .subscribe((res) => {
            this.project.set(res.project);
            this.sliderImages.set(res.project.site_project_images);
            this.projectFormFirstSite.set(res.project.project_form_first_site);
            this.projectFormSecondSite.set(
              res.project.project_form_second_site
            );
            // Handle SEO
            if (res.seotag) {
              this.updateSEO(res.seotag, res.project);
            } else {
              this.seoHelper.updateSEOWithFallback();
            }
          });
      });
  }

  private updateSEO(seoData: Seotag, project: Project): void {
    this.seoHelper.updateProjectSEO(seoData, {
      title: project.project_title,
      description: project.project_description,
      image: project.main_image
        ? `${this.imageUrl}${project.main_image}`
        : undefined,
    });
  }
  projectSliderOptions = computed<OwlOptions>(() => {
    const isRtl = this.currentLang() === 'ar';

    return {
      loop: true,
      mouseDrag: true,
      touchDrag: true,
      pullDrag: false,
      dots: true,
      navSpeed: 700,
      rtl: isRtl, // Dynamic RTL based on language
      responsive: {
        0: {
          items: 1,
        },
        576: {
          items: 2,
        },
        768: {
          items: 2,
        },
        992: {
          items: 2,
        },
      },
      nav: false,
      autoplay: true,
      autoplayTimeout: 10000,
      autoplayHoverPause: false,
      margin: 5,
    };
  });

  /**
   * Opens the lightbox with the selected image
   * @param index - The index of the image to show in lightbox
   */
  openLightbox(index: number): void {
    // Start subscription for lightbox events
    this._subscription = this._lightboxEvent.lightboxEvent$.subscribe(
      (event: any) => {
        this._onReceivedEvent(event);
      }
    );

    const album = this.sliderImages().map((img) => ({
      src: this.imageUrl + img.main_image,
      caption: this.project()!.project_name,
      thumb: this.imageUrl + img.main_image,
    }));

    // Open lightbox with configuration options
    this.lightbox.open(album, index, {
      wrapAround: true,
      showImageNumberLabel: true,
      centerVertically: true,
      enableTransition: true,
      showZoom: true,
    });
  }

  // Handle lightbox events
  private _onReceivedEvent(event: any): void {
    if (event.id === LIGHTBOX_EVENT.CLOSE) {
      // Unsubscribe when lightbox is closed
      if (this._subscription) {
        this._subscription.unsubscribe();
      }
    }

    if (event.id === LIGHTBOX_EVENT.OPEN) {
      // Event fired when lightbox opens
      console.log('Lightbox opened');
    }

    if (event.id === LIGHTBOX_EVENT.CHANGE_PAGE) {
      // Event fired when changing images
      console.log('Image changed to index:', event.data);
    }
  }

  // Close lightbox programmatically (if needed)
  closeLightbox(): void {
    this.lightbox.close();
  }

  ngOnDestroy(): void {
    this.destroy$.next();
    this.destroy$.complete();
    if (this._subscription) {
      this._subscription.unsubscribe();
    }
  }
}
