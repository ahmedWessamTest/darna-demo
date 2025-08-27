import { Component, inject, signal } from '@angular/core';
import { LanguageService } from '@core/services/lang/language.service';
import { SEOHelperService } from '@core/services/seo/seo-helper.service';
import { TranslateModule } from '@ngx-translate/core';
import { BannerComponent } from '@shared/components/banner/banner.component';
import { Banner, Seotag } from '@shared/interfaces/global-interface';
import { Subject, takeUntil } from 'rxjs';
import { Blogs } from '../res/interfaces/blogs';
import { BlogService } from '../res/services/blog.service';
import { PreviewLatestBlogComponent } from './preview-latest-blog/preview-latest-blog.component';

@Component({
  selector: 'app-blog-list',
  imports: [PreviewLatestBlogComponent, BannerComponent, TranslateModule],
  templateUrl: './blog-list.component.html',
  styleUrl: './blog-list.component.css',
})
export class BlogListComponent {
  private blogService = inject(BlogService);

  private currentLang = inject(LanguageService).getLanguage();

  private seoHelper = inject(SEOHelperService);

  blogsData = signal<Blogs | null>(null);
  currentPage = signal<number>(1);
  isLoading = signal<boolean>(false);
  bannerData = signal<Banner>({} as Banner);
  seotag = signal<Seotag>({} as Seotag);

  destroy$ = new Subject<void>();

  ngOnDestroy(): void {
    this.destroy$.next();
    this.destroy$.complete();
  }

  ngOnInit(): void {
    this.getBlogs(1);
  }

  getBlogs(page: number = 1) {
    this.isLoading.set(true);
    this.currentPage.set(page);

    this.currentLang.pipe(takeUntil(this.destroy$)).subscribe((lang) => {
      this.blogService.getAllBlogs(lang, page).subscribe({
        next: (res) => {
          this.blogsData.set(res.blogs);
          this.bannerData.set(res.banner);
          // Handle SEO
          if (res.seotag) {
            this.seotag.set(res.seotag);
            this.seoHelper.updatePageSEO(res.seotag);
          } else {
            this.seoHelper.updateSEOWithFallback();
          }
          this.isLoading.set(false);
        },
        error: () => {
          this.isLoading.set(false);
        },
      });
    });
  }

  onPageChange(page: number): void {
    this.getBlogs(page);
    // Scroll to top of the page
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }
}
