import { isPlatformBrowser } from '@angular/common';
import { inject, Pipe, PipeTransform, PLATFORM_ID } from '@angular/core';
import { TranslateService } from '@ngx-translate/core';

@Pipe({
  name: 'insertAd',
  standalone: true,
})
export class InsertAdPipe implements PipeTransform {
  private translateService = inject(TranslateService);
  private _PLATFORM_ID = inject(PLATFORM_ID);

  transform(content: string): string {
    // Get the translated values
    const whatsappDesc = this.translateService.instant('whatsapp-desc');
    const contactUsNow = this.translateService.instant('Contact-us-now');

    const adBanner = `
              <div
                class="ltr:border-l-4 my-5 rtl:border-r-4 border-blue-600 py-5 px-3 mb-6 bg-blue-50 ltr:rounded-r-lg rtl:rounded-l-lg relative flex flex-col items-center text-center"
              >
                <h2 class="text-gray-800 text-[20px] font-bold mb-2">
                  ${whatsappDesc}
                </h2>
                <p class="text-gray-600 text-sm mb-4">
                  ${contactUsNow}
                </p>
                <a
    href="https://api.whatsapp.com/send?phone=201028000042"
                  target="_blank"
                  class="bg-green-500 text-white px-4 py-2 rounded flex items-center"
                >
                  <div class="whatspp flex items-center gap-2">
                    <img
                      src="https://fpico.org/images/WhatsApp_icon_Floating_icon.png"
                      alt="Whatsapp connect"
                    />
                    <span>Whatsapp</span>
                  </div>
                </a>
              </div>
    `;

    let elements = this.splitContentToElements(content);

    // Insert ad banner after every 10 elements
    for (let i = 10; i < elements.length; i += 11) {
      elements.splice(i, 0, adBanner);
    }

    return elements.join('');
  }

  // Function to split content into individual elements
  private splitContentToElements(content: string): string[] {
    if (isPlatformBrowser(this._PLATFORM_ID)) {
      const parser = new DOMParser();
      const doc = parser.parseFromString(content, 'text/html');
      const elements = Array.from(doc.body.children);
      return elements.map((el) => el.outerHTML);
    }
    return [];
  }
}
