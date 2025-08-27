import { CommonModule } from '@angular/common';
import { Component, inject, Input } from '@angular/core';
import { toSignal } from '@angular/core/rxjs-interop';
import { imageUrl } from '@core/env/env';
import { LanguageService } from '@core/services/lang/language.service';
import { TranslateModule } from '@ngx-translate/core';
import { CarouselModule, OwlOptions } from 'ngx-owl-carousel-o';
import { Client } from 'src/app/pages/home/res/interfaces/home';

@Component({
  selector: 'app-main-partners-slider',
  imports: [CommonModule, TranslateModule, CarouselModule],
  templateUrl: './main-partners-slider.component.html',
  styleUrl: './main-partners-slider.component.css',
})
export class MainPartnersSliderComponent {
  private readonly languageService = inject(LanguageService);

  imageUrl = imageUrl;

  // RTL support
  isRTL = toSignal(this.languageService.getLanguage(), { initialValue: 'ar' });

  @Input({ required: true, alias: 'partners' }) sliderItem: Client[] = [];

  ngOnChanges() {
    console.log(this.sliderItem);
  }
  // Owl Carousel options
  customOptions: OwlOptions = {
    loop: true,
    mouseDrag: true,
    rtl: this.isRTL() === 'ar',
    touchDrag: true,
    pullDrag: false,
    dots: true,
    navSpeed: 600,
    responsive: {
      0: {
        items: 2,
      },
      576: {
        items: 3,
      },
      768: {
        items: 4,
      },
      992: {
        items: 6,
      },
    },
    nav: false,
    autoplay: true,
    autoplayTimeout: 4000,
    autoplayHoverPause: false,
  };
}
