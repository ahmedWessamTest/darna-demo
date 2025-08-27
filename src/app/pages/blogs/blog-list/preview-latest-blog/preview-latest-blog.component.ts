import { AsyncPipe, NgOptimizedImage } from '@angular/common';
import { Component, EventEmitter, inject, Input, Output } from '@angular/core';
import { RouterLink } from '@angular/router';
import { apiUrl } from '@core/env/env';
import { LanguageService } from '@core/services/lang/language.service';
import { TranslateModule } from '@ngx-translate/core';
import { CardSkeletonComponent } from '@shared/components/skeleton/card-skeleton/card-skeleton.component';
import { Blogs, Link } from '../../res/interfaces/blogs';

@Component({
  selector: 'app-preview-latest-blog',
  imports: [
    RouterLink,
    TranslateModule,
    AsyncPipe,
    CardSkeletonComponent,
    NgOptimizedImage,
  ],
  templateUrl: './preview-latest-blog.component.html',
  styleUrl: './preview-latest-blog.component.css',
})
export class PreviewLatestBlogComponent {
  private _languageService = inject(LanguageService);
  currentLang = this._languageService.getLanguage();

  baseUrl = apiUrl;

  @Input({ required: true }) blogsData: Blogs | null = null;
  @Input({ required: true }) currentPage: number = 1;
  @Input({ required: true }) isLoading: boolean = false;

  @Output() pageChanged = new EventEmitter<number>();

  onPageChange(page: number): void {
    this.pageChanged.emit(page);
  }

  onPaginationClick(link: Link): void {
    if (!link.url || link.active) {
      return;
    }

    // Extract page number from URL
    const pageMatch = link.url.match(/page=(\d+)/);
    if (pageMatch) {
      const pageNumber = parseInt(pageMatch[1], 10);
      this.pageChanged.emit(pageNumber);
    }
  }
}
