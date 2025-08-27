import { Component, inject, Input } from '@angular/core';
import { imageUrl } from '@core/env/env';
import { SafeHtmlPipe } from '@core/pipes/safe-html.pipe';
import { LanguageService } from '@core/services/lang/language.service';
import { TranslateModule } from '@ngx-translate/core';
import { MainButtonComponent } from '@shared/components/main-button/main-button.component';
import { ProjectAreaSkeletonComponent } from '@shared/components/skeleton/project-area-skeleton/project-area-skeleton.component';
import { AboutHome } from '../../res/interfaces/home';

@Component({
  selector: 'app-about-us-preview',
  imports: [
    MainButtonComponent,
    TranslateModule,
    SafeHtmlPipe,
    ProjectAreaSkeletonComponent,
  ],
  templateUrl: './about-us-preview.component.html',
  styleUrl: './about-us-preview.component.css',
})
export class AboutUsPreviewComponent {
  @Input({ required: true }) aboutHome: AboutHome = {} as AboutHome;

  private languageService = inject(LanguageService);

  baseImageUrl = imageUrl;
  currentLanguage: string = 'ar';

  lang = this.languageService.getLanguage().subscribe((lang) => {
    this.currentLanguage = lang;
  });
}
