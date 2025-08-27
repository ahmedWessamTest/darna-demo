import { AsyncPipe, NgOptimizedImage } from '@angular/common';
import { Component, inject } from '@angular/core';
import { RouterLink } from '@angular/router';
import { LanguageService } from '@core/services/lang/language.service';
import { TranslateModule } from '@ngx-translate/core';

@Component({
  selector: 'app-hero-skeleton',
  imports: [AsyncPipe, RouterLink, TranslateModule, NgOptimizedImage],
  templateUrl: './hero-skeleton.component.html',
  styleUrl: './hero-skeleton.component.css',
})
export class HeroSkeletonComponent {
  currentLang = inject(LanguageService).getLanguage();
}
