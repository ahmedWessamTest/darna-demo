import { Component, inject, signal } from '@angular/core';
import { LanguageService } from '@core/services/lang/language.service';
import { SEOHelperService } from '@core/services/seo/seo-helper.service';
import { MainPartnersSliderComponent } from '@shared/components/main-partners-slider/main-partners-slider.component';
import { CardSkeletonComponent } from '@shared/components/skeleton/card-skeleton/card-skeleton.component';
import { ContactUsSkeletonComponent } from '@shared/components/skeleton/contact-us-skeleton/contact-us-skeleton.component';
import { HeroSkeletonComponent } from '@shared/components/skeleton/hero-skeleton/hero-skeleton.component';
import { ProjectsSkeletonComponent } from '@shared/components/skeleton/projects-skeleton/projects-skeleton.component';
import { Seotag } from '@shared/interfaces/global-interface';
import { Subject, takeUntil } from 'rxjs';
import { AboutUsPreviewComponent } from './components/about-us-preview/about-us-preview.component';
import { BlogsComponent } from './components/blogs/blogs.component';
import { ContactFormComponent } from './components/contact-form/contact-form.component';
import { CounterComponent } from './components/counter/counter.component';
import { HeroComponent } from './components/hero/hero.component';
import { ProjectsComponent } from './components/projects/projects.component';
import { TestimonialsComponent } from './components/testimonials/testimonials.component';
import { WhyUsComponent } from './components/why-us/why-us.component';
import {
  AboutHome,
  Blog,
  Client,
  Counter,
  Feature,
  Project,
  Slider,
  Testimonial,
} from './res/interfaces/home';
import { HomeService } from './res/interfaces/home.service';
@Component({
  selector: 'app-home',
  standalone: true,
  imports: [
    HeroComponent,
    WhyUsComponent,
    ProjectsComponent,
    TestimonialsComponent,
    BlogsComponent,
    AboutUsPreviewComponent,
    CardSkeletonComponent,
    HeroSkeletonComponent,
    ProjectsSkeletonComponent,
    ContactUsSkeletonComponent,
    ContactFormComponent,
    MainPartnersSliderComponent,
    CounterComponent,
  ],
  templateUrl: './home.component.html',
  styleUrl: './home.component.css',
})
export class HomeComponent {
  private homeServices = inject(HomeService);
  private seoHelper = inject(SEOHelperService);
  private currentLang = inject(LanguageService).getLanguage();

  aboutHome = signal<AboutHome>({} as AboutHome);
  sliders = signal<Slider[]>([]);
  features = signal<Feature[]>([]);
  clients = signal<Client[]>([]);
  projects = signal<Project[]>([]);
  testimonials = signal<Testimonial[]>([]);
  blogs = signal<Blog[]>([]);
  counters = signal<Counter[]>([]);
  seotag = signal<Seotag>({} as Seotag);
  counter = signal<Counter[]>([]);

  destroy$ = new Subject<void>();

  ngOnDestroy(): void {
    this.destroy$.next();
    this.destroy$.complete();
  }

  ngOnInit(): void {
    this.getHomeData();
  }

  getHomeData() {
    this.currentLang.pipe(takeUntil(this.destroy$)).subscribe((lang) => {
      this.homeServices.homeData(lang).subscribe((res) => {
        this.aboutHome.set(res.aboutHome);
        this.sliders.set(res.sliders);
        this.features.set(res.features);
        this.clients.set(res.clients);
        this.projects.set(res.projects);
        this.testimonials.set(res.testimonials);
        this.blogs.set(res.blogs);
        this.counters.set(res.counters);
        this.counter.set(res.counters);
        // Handle SEO
        console.log(res.seotag);
        if (res?.seotag) {
          this.seotag.set(res.seotag);
          this.seoHelper.updatePageSEO(res.seotag);
        }
      });
    });
  }
}
