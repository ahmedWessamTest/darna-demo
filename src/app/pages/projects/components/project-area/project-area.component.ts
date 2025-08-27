import { Component, inject, Input, signal } from '@angular/core';
import { imageUrl } from '@core/env/env';
import { SafeHtmlPipe } from '@core/pipes/safe-html.pipe';
import { LanguageService } from '@core/services/lang/language.service';
import { TranslateModule } from '@ngx-translate/core';
import { OutSideBtnMainComponent } from '@shared/components/out-side-btn-main/out-side-btn-main.component';
import { OutSideBtnOutlineComponent } from '@shared/components/out-side-btn-outline/out-side-btn-outline.component';
import { Project } from '../../res/interfaces/project';

@Component({
  selector: 'app-project-area',
  imports: [
    TranslateModule,
    OutSideBtnMainComponent,
    OutSideBtnOutlineComponent,
    SafeHtmlPipe,
  ],
  templateUrl: './project-area.component.html',
  styleUrl: './project-area.component.css',
})
export class ProjectAreaComponent {
  private readonly languageService = inject(LanguageService);
  @Input() project = signal<Project>({} as Project);

  currentLanguage: string = 'ar';

  lang = this.languageService.getLanguage().subscribe((lang) => {
    this.currentLanguage = lang;
  });

  readonly imageUrl = imageUrl;
  // Available plan numbers
  // planNumbers = [87, 97, 102, 103, 104, 108, 110, 126, 131, 132, 134, 136];

  // // Currently selected plan using signals
  // selectedPlan = signal(87); // Default to first plan

  // // Plan images mapping
  // planImages: Record<number, string> = {
  //   87: 'img/darna-images/plans/plan-87.jpg',
  //   97: 'img/darna-images/plans/plan-97.jpg',
  //   102: 'img/darna-images/plans/plan-102.jpg',
  //   103: 'img/darna-images/plans/plan-103.jpg',
  //   104: 'img/darna-images/plans/plan-104.jpg',
  //   108: 'img/darna-images/plans/plan-108.jpg',
  //   110: 'img/darna-images/plans/plan-110.jpg',
  //   126: 'img/darna-images/plans/plan-126.jpg',
  //   131: 'img/darna-images/plans/plan-131.jpg',
  //   132: 'img/darna-images/plans/plan-132.jpg',
  //   134: 'img/darna-images/plans/plan-134.jpg',
  //   136: 'img/darna-images/plans/plan-136.jpg',
  // };

  // /**
  //  * Selects a plan and updates the displayed image
  //  * @param planNumber - The selected plan number
  //  */
  // selectPlan(planNumber: number): void {
  //   this.selectedPlan.set(planNumber);
  // }

  // /**
  //  * Gets the image source for the currently selected plan
  //  * @returns The image path for the selected plan
  //  */
  // getSelectedPlanImage(): string {
  //   return (
  //     this.planImages[this.selectedPlan()] ||
  //     '/img/property/property-details2.jpg'
  //   );
  // }
}
