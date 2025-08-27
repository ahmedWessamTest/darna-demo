import {
  Component,
  computed,
  inject,
  Input,
  OnDestroy,
  signal,
} from '@angular/core';
import { imageUrl } from '@core/env/env';
import { SafeHtmlPipe } from '@core/pipes/safe-html.pipe';
import { LanguageService } from '@core/services/lang/language.service';
import { TranslateModule } from '@ngx-translate/core';
import { CarouselModule, OwlOptions } from 'ngx-owl-carousel-o';
import { Subscription } from 'rxjs';
import { Testimonial } from '../../res/interfaces/home';

@Component({
  selector: 'app-testimonials',
  imports: [CarouselModule, TranslateModule, SafeHtmlPipe],
  templateUrl: './testimonials.component.html',
  styleUrl: './testimonials.component.css',
})
export class TestimonialsComponent implements OnDestroy {
  private languageService = inject(LanguageService);

  private langSubscription?: Subscription;

  currentLang = signal<string>('ar');

  baseImageUrl = imageUrl;

  customOptions = computed<OwlOptions>(() => {
    const isRtl = this.currentLang() === 'ar';

    return {
      loop: true,
      mouseDrag: true,
      touchDrag: true,
      pullDrag: false,
      dots: true,
      navSpeed: 700,
      rtl: isRtl, // Dynamic RTL based on language
      responsive: {
        0: {
          items: 1,
        },
        768: {
          items: 2,
        },
        1024: {
          items: 2,
        },
      },
      nav: false,
      autoplay: true,
      autoplayTimeout: 10000,
      autoplayHoverPause: false,
      margin: 5,
    };
  });

  @Input({ required: true }) testimonials: Testimonial[] = [];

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
}
