import { AsyncPipe } from '@angular/common';
import { Component, inject, OnDestroy, signal } from '@angular/core';
import { ActivatedRoute, RouterLink } from '@angular/router';
import { apiUrl } from '@core/env/env';
import { InsertAdPipe } from '@core/pipes/insert-ad.pipe';
import { SafeHtmlPipe } from '@core/pipes/safe-html.pipe';
import { LanguageService } from '@core/services/lang/language.service';
import { SEOHelperService } from '@core/services/seo/seo-helper.service';
import { TranslateModule } from '@ngx-translate/core';
import { BannerComponent } from '@shared/components/banner/banner.component';
import { CardSkeletonComponent } from '@shared/components/skeleton/card-skeleton/card-skeleton.component';
import { ProjectAreaSkeletonComponent } from '@shared/components/skeleton/project-area-skeleton/project-area-skeleton.component';
import { Banner, Seotag } from '@shared/interfaces/global-interface';
import { Subject, takeUntil } from 'rxjs';
import { Blog, RelatedBlog } from '../res/interfaces';
import { BlogService } from '../res/services/blog.service';

@Component({
  selector: 'app-blog',
  imports: [
    BannerComponent,
    RouterLink,
    AsyncPipe,
    TranslateModule,
    InsertAdPipe,
    SafeHtmlPipe,
    ProjectAreaSkeletonComponent,
    CardSkeletonComponent,
  ],
  templateUrl: './blog.component.html',
  styleUrl: './blog.component.css',
})
export class BlogComponent implements OnDestroy {
  private route = inject(ActivatedRoute);
  private blogService = inject(BlogService);
  private seoHelper = inject(SEOHelperService);
  currentLang = inject(LanguageService).getLanguage();

  baseUrl = apiUrl;

  blog = signal<Blog>({} as Blog);
  relatedBlogs = signal<RelatedBlog[]>([]);
  banner = signal<Banner>({} as Banner);
  seotag = signal<Seotag>({} as Seotag);

  destroy$ = new Subject<void>();

  ngOnInit(): void {
    this.getBlogDetails();
  }

  private getBlogDetails(): void {
    this.currentLang.pipe(takeUntil(this.destroy$)).subscribe((lang) => {
      const slug = this.route.snapshot.params['slug'];
      this.blogService.getBlogDetails(lang, slug).subscribe((data) => {
        this.blog.set(data.blog);
        this.relatedBlogs.set(data.relatedBlogs);
        this.banner.set(data.banner);
        // Handle SEO with the new helper service
        if (data?.seotag) {
          this.seotag.set(data.seotag);
          this.updateSEO(data.seotag, data.blog);
        } else {
          // Fallback to default SEO when no backend data
          this.seoHelper.updateSEOWithFallback();
        }
      });
    });
  }

  /**
   * Update SEO using the helper service
   */
  private updateSEO(seoData: Seotag, blog: Blog): void {
    this.seoHelper.updateBlogSEO(seoData, {
      title: blog.blog_title,
      content: blog.blog_text,
      image: blog.main_image ? `${this.baseUrl}${blog.main_image}` : undefined,
      author: 'دارنا',
    });
  }

  ngOnDestroy(): void {
    this.destroy$.next();
    this.destroy$.complete();
  }
}
