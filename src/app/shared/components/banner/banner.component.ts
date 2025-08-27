import { NgOptimizedImage } from '@angular/common';
import { Component, inject, Input } from '@angular/core';
import { imageUrl } from '@core/env/env';
import { LanguageService } from '@core/services/lang/language.service';
import { TranslateModule } from '@ngx-translate/core';
import { BannerSkeletonComponent } from '../skeleton/banner-skeleton/banner-skeleton.component';

@Component({
  selector: 'app-banner',
  imports: [TranslateModule, NgOptimizedImage, BannerSkeletonComponent],
  templateUrl: './banner.component.html',
  styleUrl: './banner.component.css',
})
export class BannerComponent {
  @Input({ required: true }) path: string = '';
  @Input({ required: true }) image: string = '';
  @Input({ required: false }) altImage: string = '';

  currentLang = inject(LanguageService).getLanguage();

  imageUrl = imageUrl;
}
