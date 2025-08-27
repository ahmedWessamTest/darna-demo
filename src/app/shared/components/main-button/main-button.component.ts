import { AsyncPipe } from '@angular/common';
import { Component, inject, Input } from '@angular/core';
import { RouterLink } from '@angular/router';
import { LanguageService } from '@core/services/lang/language.service';

@Component({
  selector: 'app-main-button',
  imports: [RouterLink, AsyncPipe],
  templateUrl: './main-button.component.html',
  styleUrl: './main-button.component.css',
})
export class MainButtonComponent {
  private lang = inject(LanguageService);

  isRTL = this.lang.getIsArabic();
  currentLang = this.lang.getLanguage();

  @Input({ required: true }) title: string = '';

  @Input({ required: true }) href: string = '';

  @Input({ required: true }) class: string = '';

  @Input({ required: true }) target: string = '';
}
