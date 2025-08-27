import { AsyncPipe } from '@angular/common';
import { Component, inject, Input, input } from '@angular/core';
import { RouterLink } from '@angular/router';
import { LanguageService } from '@core/services/lang/language.service';

@Component({
  selector: 'app-outline-button',
  imports: [RouterLink, AsyncPipe],
  templateUrl: './outline-button.component.html',
  styleUrl: './outline-button.component.css',
})
export class OutlineButtonComponent {
  private lang = inject(LanguageService);
  currentLang = this.lang.getLanguage();
  isRTL = 'ar';
  title = input.required<string>();
  @Input({ required: true }) href = '';

  constructor() {
    this.lang.getLanguage().subscribe((lang) => {
      this.isRTL = lang;
    });
  }
}
