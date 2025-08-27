import { AsyncPipe, NgOptimizedImage } from '@angular/common';
import {
  Component,
  computed,
  inject,
  Input,
  OnDestroy,
  signal,
} from '@angular/core';
import { RouterLink } from '@angular/router';
import { imageUrl } from '@core/env/env';
import { SafeHtmlPipe } from '@core/pipes/safe-html.pipe';
import { LanguageService } from '@core/services/lang/language.service';
import { TranslateModule } from '@ngx-translate/core';
import { CarouselModule, OwlOptions } from 'ngx-owl-carousel-o';
import { Subscription } from 'rxjs';
import { Slider } from '../../res/interfaces/home';

@Component({
  selector: 'app-hero',
  standalone: true,
  imports: [
    TranslateModule,
    RouterLink,
    AsyncPipe,
    CarouselModule,
    SafeHtmlPipe,
    NgOptimizedImage,
  ],
  templateUrl: './hero.component.html',
  styleUrl: './hero.component.css',
})
export class HeroComponent implements OnDestroy {
  private languageService = inject(LanguageService);

  private langSubscription?: Subscription;

  currentLang = signal<string>('ar');

  currentLanguage = this.languageService.getLanguage();

  imageUrl = imageUrl;

  // Computed property for carousel options that updates based on language
  heroSliderOptions = computed<OwlOptions>(() => {
    const isRtl = this.currentLang() === 'ar';
    return {
      loop: true,
      mouseDrag: true,
      touchDrag: false,
      pullDrag: false,
      dots: true,
      navSpeed: 800,
      rtl: isRtl,
      nav: false,
      navText: [
        '<i class="fas fa-chevron-left"></i>',
        '<i class="fas fa-chevron-right"></i>',
      ],
      responsive: {
        0: {
          items: 1,
        },
      },
      autoplay: true,
      autoplayTimeout: 6000,
      autoplayHoverPause: false,
      margin: 0,
      smartSpeed: 600, // Smooth transition in ms
    };
  });

  @Input({ required: true }) sliderContent: Slider[] = [];

  constructor() {
    // Subscribe to language changes
    this.langSubscription = this.languageService
      .getLanguage()
      .subscribe((lang) => {
        this.currentLang.set(lang);
      });
  }

  ngOnDestroy(): void {
    this.langSubscription?.unsubscribe();
  }

  /**
   * Gets the current slide content based on selected language
   * @param slide - The slide content object
   * @returns The localized content for the current language
   */
  // getCurrentSlideContent(slide: Slider) {
  //   return this.currentLang() === 'ar' ? slide.ar : slide.en;
  // }
}
