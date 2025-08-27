import { AsyncPipe } from '@angular/common';
import { Component, inject, input } from '@angular/core';
import { RouterLink } from '@angular/router';
import { LanguageService } from '@core/services/lang/language.service';

@Component({
  selector: 'app-solid-button',
  imports: [RouterLink, AsyncPipe],
  templateUrl: './solid-button.component.html',
  styleUrl: './solid-button.component.css',
})
export class SolidButtonComponent {
  private lang = inject(LanguageService);

  currentLang = this.lang.getLanguage();

  title = input.required<string>();
  href = input.required<string>();
}
