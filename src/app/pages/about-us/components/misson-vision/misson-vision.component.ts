import { Component, inject, Input } from '@angular/core';
import { SafeHtmlPipe } from '@core/pipes/safe-html.pipe';
import { LanguageService } from '@core/services/lang/language.service';
import { TranslateModule } from '@ngx-translate/core';
import { About } from '../../res';

@Component({
  selector: 'app-misson-vision',
  imports: [SafeHtmlPipe, TranslateModule],
  templateUrl: './misson-vision.component.html',
  styleUrl: './misson-vision.component.css',
})
export class MissonVisionComponent {
  @Input({ required: true }) missionVision: About = {} as About;
  currentLanguage: string = 'ar';
  lang = inject(LanguageService)
    .getLanguage()
    .subscribe((lang) => {
      this.currentLanguage = lang;
    });
}
