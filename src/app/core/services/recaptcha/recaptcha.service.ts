import { isPlatformBrowser } from '@angular/common';
import { inject, Injectable, PLATFORM_ID } from '@angular/core';
import { ReCaptchaV3Service } from 'ng-recaptcha';

@Injectable({
  providedIn: 'root',
})
export class RecaptchaService {
  private readonly recaptchaV3Service = inject(ReCaptchaV3Service);
  private readonly platformId = inject(PLATFORM_ID);

  /**
   * Execute reCAPTCHA v3 with proper browser environment checking
   * @param action - The action name for this reCAPTCHA execution
   * @returns Promise<string> - The reCAPTCHA token
   * @throws Error if reCAPTCHA execution fails or not in browser environment
   */
  async executeRecaptcha(action: string): Promise<string> {
    // Only execute reCAPTCHA in browser environment
    if (!isPlatformBrowser(this.platformId)) {
      throw new Error('reCAPTCHA can only be executed in browser environment');
    }

    try {
      const token = await this.recaptchaV3Service.execute(action).toPromise();

      if (!token) {
        throw new Error('Failed to get reCAPTCHA token');
      }

      return token;
    } catch (error) {
      console.error('reCAPTCHA execution error:', error);
      throw new Error(`reCAPTCHA execution failed: ${error}`);
    }
  }

  /**
   * Check if reCAPTCHA is available in the current environment
   * @returns boolean - true if in browser environment
   */
  isRecaptchaAvailable(): boolean {
    return isPlatformBrowser(this.platformId);
  }
}
