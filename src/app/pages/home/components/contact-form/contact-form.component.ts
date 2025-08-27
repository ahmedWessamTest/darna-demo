import { CommonModule } from '@angular/common';
import { Component, inject, PLATFORM_ID } from '@angular/core';
import {
  FormBuilder,
  FormGroup,
  ReactiveFormsModule,
  Validators,
} from '@angular/forms';
import { NotificationService } from '@core/services/notification/notification.service';
import { TranslateModule, TranslateService } from '@ngx-translate/core';
import { RecaptchaModule } from 'ng-recaptcha';
import { ToastrService } from 'ngx-toastr';
import { ContactUsService } from 'src/app/pages/contact-us/res/contact-us.service';

@Component({
  selector: 'app-contact-form',
  standalone: true,
  imports: [
    ReactiveFormsModule,
    TranslateModule,
    CommonModule,
    RecaptchaModule,
  ],
  templateUrl: './contact-form.component.html',
  styleUrl: './contact-form.component.css',
})
export class ContactFormComponent {
  private readonly formBuilder = inject(FormBuilder);

  private readonly translateService = inject(TranslateService);

  // private readonly recaptchaV3Service = inject(ReCaptchaV3Service);

  private readonly platformId = inject(PLATFORM_ID);

  private readonly contactUsService = inject(ContactUsService);

  private readonly notificationService = inject(NotificationService);

  private readonly toastr = inject(ToastrService);

  contactForm: FormGroup = this.formBuilder.group({
    name: [
      '',
      [
        Validators.required,
        Validators.minLength(3),
        Validators.pattern(/^[a-zA-Z\s]+$/),
      ],
    ],
    email: [
      '',
      [
        Validators.required,
        Validators.email,
        Validators.pattern(/^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/),
      ],
    ],
    phone: [
      '',
      [
        Validators.required,
        Validators.minLength(10),
        Validators.pattern(/^[0-9]+$/),
      ],
    ],
    message: ['', [Validators.required, Validators.minLength(10)]],
  });

  isSubmitting = false;
  submitMessage = '';

  /**
   * Get validation error message for a form control
   * @param controlName - The name of the form control
   * @returns The translated error message or null if no error
   */
  getValidationMessage(controlName: string): string | null {
    const control = this.contactForm.get(controlName);
    if (control && control.errors && control.touched) {
      const errors = control.errors;

      // Handle different validation error types
      if (errors['required']) {
        return this.translateService.instant(
          `contact.validation.${controlName}.required`
        );
      }

      if (errors['minlength']) {
        const requiredLength = errors['minlength'].requiredLength;
        return this.translateService.instant(
          `contact.validation.${controlName}.minlength`,
          { length: requiredLength }
        );
      }

      if (errors['email']) {
        return this.translateService.instant(
          'contact.validation.email.invalid'
        );
      }

      if (errors['pattern']) {
        return this.translateService.instant(
          'contact.validation.email.pattern'
        );
      }
    }

    return null;
  }

  /**
   * Check if a form control has validation errors and has been touched
   * @param controlName - The name of the form control
   * @returns true if the control has errors and has been touched
   */
  hasValidationError(controlName: string): boolean {
    const control = this.contactForm.get(controlName);
    return !!(control && control.errors && control.touched);
  }

  // /**
  //  * Handle form submission with reCAPTCHA v3 validation
  //  */
  // async onSubmit(): Promise<void> {
  //   if (!this.contactForm.valid) {
  //     // Mark all fields as touched to show validation errors
  //     Object.keys(this.contactForm.controls).forEach((key) => {
  //       this.contactForm.get(key)?.markAsTouched();
  //     });
  //     return;
  //   }

  //   // Only execute reCAPTCHA in browser environment
  //   if (!isPlatformBrowser(this.platformId)) {
  //     console.warn('reCAPTCHA can only be executed in browser environment');
  //     return;
  //   }

  //   this.isSubmitting = true;
  //   this.submitMessage = '';

  //   try {
  //     // Execute reCAPTCHA v3
  //     const token = await this.recaptchaV3Service
  //       .execute('contact_form')
  //       .toPromise();

  //     if (!token) {
  //       throw new Error('Failed to get reCAPTCHA token');
  //     }

  //     // Prepare form data with reCAPTCHA token
  //     const formData = {
  //       ...this.contactForm.value,
  //       recaptchaToken: token,
  //     };

  //     // Submit to server
  //     this.contactUsService.sendContactUsData(formData).subscribe({
  //       next: (res) => {
  //         if (res.en_message) {
  //           this.toastr.success(res.en_message);
  //           this.submitMessage = res.en_message;
  //         } else {
  //           this.toastr.error(res.ar_message);
  //           this.submitMessage = res.ar_message;
  //         }
  //         this.contactForm.reset();
  //       },
  //       error: (error) => {
  //         console.error('Form submission error:', error);
  //         this.submitMessage =
  //           this.translateService.instant('contact.form.error');
  //         this.toastr.error(error.error?.message || 'An error occurred');
  //       },
  //       complete: () => {
  //         this.isSubmitting = false;
  //       },
  //     });
  //   } catch (error) {
  //     console.error('reCAPTCHA error:', error);
  //     this.submitMessage = this.translateService.instant('contact.form.error');
  //     this.isSubmitting = false;
  //   }
  // }

  // /**
  //  * Handle reCAPTCHA resolution (for debugging)
  //  */
  // resolved(captchaResponse: any) {
  //   console.log(`Resolved captcha with response: ${captchaResponse}`);
  // }

  /**
   * Handle form submission with reCAPTCHA v3 validation
   */
  onSubmit() {
    if (!this.contactForm.valid) {
      // Mark all fields as touched to show validation errors
      Object.keys(this.contactForm.controls).forEach((key) => {
        this.contactForm.get(key)?.markAsTouched();
      });
      return;
    }

    this.isSubmitting = true;
    this.submitMessage = '';

    // Submit to server
    this.contactUsService.sendContactUsData(this.contactForm.value).subscribe({
      next: (res) => {
        if (res.en_message) {
          this.toastr.success(res.en_message);
          this.submitMessage = res.en_message;
        } else {
          this.toastr.error(res.ar_message);
          this.submitMessage = res.ar_message;
        }
        this.contactForm.reset();
      },
      error: (error) => {
        console.error('Form submission error:', error);
        this.submitMessage =
          this.translateService.instant('contact.form.error');
        this.toastr.error(error.error?.message || 'An error occurred');
      },
      complete: () => {
        this.isSubmitting = false;
      },
    });
  }
}
