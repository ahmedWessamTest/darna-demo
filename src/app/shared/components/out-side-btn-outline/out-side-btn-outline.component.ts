import { Component, inject, Input, input } from '@angular/core';
import { LanguageService } from '@core/services/lang/language.service';

@Component({
  selector: 'app-out-side-btn-outline',
  imports: [],
  templateUrl: './out-side-btn-outline.component.html',
  styleUrl: './out-side-btn-outline.component.css',
})
export class OutSideBtnOutlineComponent {
  private lang = inject(LanguageService);
  currentLang = this.lang.getLanguage();
  isRTL = 'ar';
  title = input.required<string>();
  @Input({ required: true }) href = '';
  @Input({ required: true }) class = '';

  constructor() {
    this.lang.getLanguage().subscribe((lang) => {
      this.isRTL = lang;
    });
  }
}
