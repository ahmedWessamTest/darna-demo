import { AsyncPipe } from '@angular/common';
import { Component, inject, Input } from '@angular/core';
import { LanguageService } from '@core/services/lang/language.service';

@Component({
  selector: 'app-out-side-btn-main',
  imports: [AsyncPipe],
  templateUrl: './out-side-btn-main.component.html',
  styleUrl: './out-side-btn-main.component.css',
})
export class OutSideBtnMainComponent {
  private lang = inject(LanguageService);

  isRTL = this.lang.getIsArabic();
  currentLang = this.lang.getLanguage();

  @Input({ required: true }) title: string = '';

  @Input({ required: true }) href: string = '';

  @Input({ required: true }) class: string = '';
}
