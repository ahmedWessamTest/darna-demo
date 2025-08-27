import { CommonModule } from '@angular/common';
import { Component, inject, signal } from '@angular/core';
import { LanguageService } from '@core/services/lang/language.service';
import { TranslateModule, TranslateService } from '@ngx-translate/core';
import { NgxSpinnerModule } from 'ngx-spinner';
import { FooterComponent } from './components/footer/footer.component';
import { NavbarComponent } from './components/navbar/navbar.component';
import { MainLayout } from './layouts/main-layout/main-layout';
import { Contact } from './pages/contact-us/res/contact-us';
import { ContactUsService } from './pages/contact-us/res/contact-us.service';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [
    CommonModule,
    TranslateModule,
    NavbarComponent,
    FooterComponent,
    NgxSpinnerModule,
    MainLayout,
  ],
  templateUrl: './app.component.html',
  styleUrls: ['./app.component.css'],
})
export class AppComponent {
  private translate = inject(TranslateService);
  private contactUs = inject(ContactUsService);
  currentLang$ = inject(LanguageService).getLanguage();

  contactUsData = signal<Contact>({} as Contact);

  constructor() {
    this.translate.addLangs(['ar', 'en']);
    this.translate.setDefaultLang('ar');
    this.translate.use('ar');
  }

  links = ['about-us', 'projects', 'careers', 'media-center', 'contact-us'];

  ngOnInit(): void {
    this.loadContactUsData();
  }

  private loadContactUsData(): void {
    this.contactUs
      .getContactUsData(this.translate.currentLang)
      .subscribe((res) => {
        this.contactUsData.set(res.contact);
      });
  }
}
