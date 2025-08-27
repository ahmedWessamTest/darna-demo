import { AsyncPipe } from '@angular/common';
import { Component, inject, signal } from '@angular/core';
import { RouterLink } from '@angular/router';
import { LanguageService } from '@core/services/lang/language.service';
import { TranslateModule } from '@ngx-translate/core';
import { IframeSkeletonComponent } from '@shared/components/skeleton/iframe-skeleton/iframe-skeleton.component';
import { Contact } from 'src/app/pages/contact-us/res/contact-us';
import { ContactUsService } from 'src/app/pages/contact-us/res/contact-us.service';

@Component({
  selector: 'app-footer',
  standalone: true,
  imports: [TranslateModule, RouterLink, AsyncPipe, IframeSkeletonComponent],
  templateUrl: './footer.component.html',
  styleUrl: './footer.component.css',
})
export class FooterComponent {
  currentLang$ = inject(LanguageService).getLanguage();

  contactUs = inject(ContactUsService);

  contactUsData = signal<Contact>({} as Contact);

  ngOnInit(): void {
    this.currentLang$.subscribe((lang) => {
      this.contactUs.getContactUsData(lang).subscribe((res) => {
        this.contactUsData.set(res.contact);
        console.log(this.contactUsData());
      });
    });
  }
}
