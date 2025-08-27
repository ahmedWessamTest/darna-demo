import { NgOptimizedImage } from '@angular/common';
import { Component, inject, Input } from '@angular/core';
import { RouterLink } from '@angular/router';
import { imageUrl } from '@core/env/env';
import { LanguageService } from '@core/services/lang/language.service';
import { CardSkeletonComponent } from '@shared/components/skeleton/card-skeleton/card-skeleton.component';
import { Daum } from '../../res/interfaces';

@Component({
  selector: 'app-project-card',
  imports: [RouterLink, CardSkeletonComponent, NgOptimizedImage],
  templateUrl: './project-card.component.html',
  styleUrl: './project-card.component.css',
})
export class ProductCardComponent {
  private readonly languageService = inject(LanguageService);
  readonly imageUrl = imageUrl;
  currentLanguage: string = 'ar';

  lang = this.languageService.getLanguage().subscribe((lang) => {
    this.currentLanguage = lang;
  });

  @Input({ required: true }) projectList: Daum[] = [];
}
