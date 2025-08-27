import { AsyncPipe } from '@angular/common';
import { Component, inject, Input } from '@angular/core';
import { RouterLink } from '@angular/router';
import { LanguageService } from '@core/services/lang/language.service';

@Component({
  selector: 'app-all-carrers',
  imports: [RouterLink, AsyncPipe],
  templateUrl: './all-carrers.component.html',
  styleUrl: './all-carrers.component.css',
})
export class AllCarrersComponent {
  @Input() allCarrers: any;

  currentLang = inject(LanguageService).getLanguage();
}
