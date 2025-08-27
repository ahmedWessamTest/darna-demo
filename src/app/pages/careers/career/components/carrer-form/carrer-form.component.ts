import { CommonModule, isPlatformBrowser } from '@angular/common';
import { Component, inject, PLATFORM_ID } from '@angular/core';
import { FormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';
import { LanguageService } from '@core/services/lang/language.service';
import { TranslateModule, TranslateService } from '@ngx-translate/core';
import { RecaptchaModule } from 'ng-recaptcha';
import { ToastrService } from 'ngx-toastr';
import { CareerService } from '../../../res/career.service';

// Custom validator for minimum salary
function minSalaryValidator(min: number) {
  return (control: any) => {
    if (!control.value || control.value === '') return null;
    const value = Number(control.value);
    return value >= min ? null : { minSalary: { min, actual: value } };
  };
}

@Component({
  selector: 'app-career-form',
  imports: [
    ReactiveFormsModule,
    TranslateModule,
    CommonModule,
    RecaptchaModule,
  ],
  templateUrl: './carrer-form.component.html',
  styleUrl: './carrer-form.component.css',
})
export class CarrerFormComponent {
  private readonly formBuilder = inject(FormBuilder);

  private readonly careerService = inject(CareerService);

  private readonly translateService = inject(TranslateService);

  private readonly toastr = inject(ToastrService);

  // private readonly recaptchaV3Service = inject(ReCaptchaV3Service);

  private readonly platformId = inject(PLATFORM_ID);

  private readonly current = inject(LanguageService)
    .getLanguage()
    .subscribe((lang) => {
      this.currentLang = lang;
    });

  currentLang = '';

  // Store the actual file object and validation state
  private selectedFile: File | null = null;
  fileValidationError: string | null = null;
  isSubmitting = false;
  submitMessage = '';

  contactForm = this.formBuilder.group({
    name: ['', [Validators.required, Validators.minLength(3)]],
    email: [
      '',
      [
        Validators.required,
        Validators.email,
        Validators.pattern(/^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/),
      ],
    ],
    phone: ['', [Validators.required, Validators.minLength(10)]],
    address: ['', [Validators.required, Validators.minLength(5)]],
    experience: ['', [Validators.pattern(/^\d*$/)]],
    current_salary: ['', [Validators.pattern(/^\d*$/)]],
    expected_salary: [
      '',
      [
        Validators.required,
        Validators.pattern(/^\d+$/),
        minSalaryValidator(1000),
      ],
    ],
    cover_letter: [''],
  });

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
          `submitForm.validation.${controlName}.required`
        );
      }

      if (errors['minSalary']) {
        const min = errors['minSalary'].min;
        return this.translateService.instant(
          'contact.validation.expectedSalary.minSalary',
          { min: min }
        );
      }

      if (errors['email']) {
        return this.translateService.instant(
          'contact.validation.email.invalid'
        );
      }

      if (errors['fileSize']) {
        return this.translateService.instant(
          'contact.validation.cvFile.fileSize'
        );
      }

      if (errors['fileType']) {
        return this.translateService.instant(
          'contact.validation.cvFile.fileType'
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

  /**
   * Check if file has validation errors
   * @returns true if file has validation errors
   */
  hasFileValidationError(): boolean {
    return !!this.fileValidationError;
  }

  /**
   * Get file validation error message
   * @returns The translated error message or null if no error
   */
  getFileValidationMessage(): string | null {
    if (this.fileValidationError === 'required') {
      return this.translateService.instant(
        'submitForm.validation.cv_file.required'
      );
    }
    if (this.fileValidationError === 'fileSize') {
      return this.translateService.instant(
        'contact.validation.cvFile.fileSize'
      );
    }
    if (this.fileValidationError === 'fileType') {
      return this.translateService.instant(
        'contact.validation.cvFile.fileType'
      );
    }
    return null;
  }

  /**
   * Handle file upload and validation
   * @param event - File input change event
   */
  onFileChange(event: Event): void {
    const input = event.target as HTMLInputElement;
    const file = input.files?.[0];

    if (file) {
      // Check file size (5MB limit)
      if (file.size > 5 * 1024 * 1024) {
        this.fileValidationError = 'fileSize';
        this.selectedFile = null;
        return;
      }

      // Check file type
      const allowedTypes = [
        'application/pdf',
        'application/msword',
        'application/vnd.openxmlformats-officedocument.wordprocessingml.document',
      ];

      if (!allowedTypes.includes(file.type)) {
        this.fileValidationError = 'fileType';
        this.selectedFile = null;
        return;
      }

      // Store the file and clear errors
      this.selectedFile = file;
      this.fileValidationError = null;
    } else {
      // No file selected
      this.selectedFile = null;
      this.fileValidationError = 'required';
    }
  }

  /**
   * Handle form submission with reCAPTCHA v3 validation
   */
  // async onSubmit(): Promise<void> {
  //   // Check if file is required and not selected
  //   if (!this.selectedFile) {
  //     this.fileValidationError = 'required';
  //   }

  //   if (
  //     !this.contactForm.valid ||
  //     !this.selectedFile ||
  //     this.fileValidationError
  //   ) {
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
  //       .execute('career_form')
  //       .toPromise();

  //     if (!token) {
  //       throw new Error('Failed to get reCAPTCHA token');
  //     }

  //     // Get form values and add the actual file and reCAPTCHA token
  //     const formValue = this.contactForm.getRawValue();
  //     const submissionData = {
  //       ...formValue,
  //       cv_file: this.selectedFile, // Pass the actual file object
  //       recaptchaToken: token,
  //     };

  //     this.careerService.submitApplication(submissionData).subscribe({
  //       next: (res: any) => {
  //         if (this.currentLang === 'ar') {
  //           this.toastr.success(res.ar_message, 'Success');
  //           this.submitMessage = res.ar_message;
  //         } else {
  //           this.toastr.success(res.en_message, 'Success');
  //           this.submitMessage = res.en_message;
  //         }
  //         this.contactForm.reset();
  //         this.selectedFile = null;
  //         this.fileValidationError = null;
  //         // Reset file input
  //         const fileInput = document.getElementById(
  //           'cvUpload'
  //         ) as HTMLInputElement;
  //         if (fileInput) {
  //           fileInput.value = '';
  //         }
  //       },
  //       error: (err: any) => {
  //         console.error('Form submission error:', err);
  //         this.submitMessage =
  //           this.translateService.instant('career.form.error');
  //         if (this.currentLang === 'ar') {
  //           this.toastr.error(err.ar_message || 'حدث خطأ', 'Error');
  //         } else {
  //           this.toastr.error(err.en_message || 'An error occurred', 'Error');
  //         }
  //       },
  //       complete: () => {
  //         this.isSubmitting = false;
  //       },
  //     });
  //   } catch (error) {
  //     console.error('reCAPTCHA error:', error);
  //     this.submitMessage = this.translateService.instant('career.form.error');
  //     this.isSubmitting = false;
  //   }
  // }

  async onSubmit(): Promise<void> {
    // Check if file is required and not selected
    if (!this.selectedFile) {
      this.fileValidationError = 'required';
    }

    if (
      !this.contactForm.valid ||
      !this.selectedFile ||
      this.fileValidationError
    ) {
      // Mark all fields as touched to show validation errors
      Object.keys(this.contactForm.controls).forEach((key) => {
        this.contactForm.get(key)?.markAsTouched();
      });
      return;
    }

    // Only execute reCAPTCHA in browser environment
    if (!isPlatformBrowser(this.platformId)) {
      console.warn('reCAPTCHA can only be executed in browser environment');
      return;
    }

    this.isSubmitting = true;
    this.submitMessage = '';

    // Get form values and add the actual file and reCAPTCHA token
    const formValue = this.contactForm.getRawValue();
    const submissionData = {
      ...formValue,
      cv_file: this.selectedFile, // Pass the actual file object
    };

    this.careerService.submitApplication(submissionData).subscribe({
      next: (res: any) => {
        if (this.currentLang === 'ar') {
          this.toastr.success(res.ar_message, 'Success');
          this.submitMessage = res.ar_message;
        } else {
          this.toastr.success(res.en_message, 'Success');
          this.submitMessage = res.en_message;
        }
        this.contactForm.reset();
        this.selectedFile = null;
        this.fileValidationError = null;
        // Reset file input
        const fileInput = document.getElementById(
          'cvUpload'
        ) as HTMLInputElement;
        if (fileInput) {
          fileInput.value = '';
        }
      },
      error: (err: any) => {
        console.error('Form submission error:', err);
        this.submitMessage = this.translateService.instant('career.form.error');
        if (this.currentLang === 'ar') {
          this.toastr.error(err.ar_message || 'حدث خطأ', 'Error');
        } else {
          this.toastr.error(err.en_message || 'An error occurred', 'Error');
        }
      },
      complete: () => {
        this.isSubmitting = false;
      },
    });
  }
}
