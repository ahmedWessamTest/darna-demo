import { CommonModule } from '@angular/common';
import { Component, inject, input, PLATFORM_ID } from '@angular/core';
import {
  FormBuilder,
  FormGroup,
  ReactiveFormsModule,
  Validators,
} from '@angular/forms';
import { TranslateModule, TranslateService } from '@ngx-translate/core';
import { RecaptchaModule } from 'ng-recaptcha';
import { ToastrService } from 'ngx-toastr';
import {
  ProjectFormFirstSite,
  ProjectFormSecondSite,
} from '../../res/interfaces/project';
import { ProjectsService } from '../../res/services/projects.service';

@Component({
  selector: 'app-project-form',
  imports: [
    ReactiveFormsModule,
    TranslateModule,
    CommonModule,
    RecaptchaModule,
  ],
  templateUrl: './project-form.component.html',
  styleUrl: './project-form.component.css',
})
export class ProjectFormComponent {
  private readonly formBuilder = inject(FormBuilder);

  private readonly projectsService = inject(ProjectsService);

  private readonly translateService = inject(TranslateService);

  // private readonly recaptchaV3Service = inject(ReCaptchaV3Service);

  private readonly platformId = inject(PLATFORM_ID);

  private readonly toastr = inject(ToastrService);

  projectFormFirstSite = input<ProjectFormFirstSite[]>([]);

  projectFormSecondSite = input<ProjectFormSecondSite[]>([]);

  formFirstInputInfo = input<string>('');

  formSecondInputInfo = input<string>('');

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
    first_input_value: ['', [Validators.required]],
    second_input_value: ['', [Validators.required]],
    message: [
      '',
      [
        Validators.required,
        Validators.minLength(10),
        Validators.pattern(/^[a-zA-Z0-9\s]+$/),
      ],
    ],
  });

  isSubmitting = false;
  submitMessage = '';

  ngOnInit(): void {
    console.log(this.formFirstInputInfo());
    console.log(this.formSecondInputInfo());
  }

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
          `contact.validation.${controlName}.pattern`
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
   * Handle form submission with reCAPTCHA v3 validation
   */
  // async onSubmit(): Promise<void> {
  //   if (this.contactForm.invalid) {
  //     this.contactForm.markAllAsTouched();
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
  //       .execute('project_form')
  //       .toPromise();

  //     if (!token) {
  //       throw new Error('Failed to get reCAPTCHA token');
  //     }

  //     // Transform form values to send actual text instead of IDs
  //     const formValue = this.contactForm.value;
  //     const transformedValue = {
  //       ...formValue,
  //       project_id: this.projectFormFirstSite()[0].project_id,
  //       first_input_value: this.getSelectedOptionText(
  //         formValue.first_input_value,
  //         this.projectFormFirstSite()
  //       ),
  //       second_input_value: this.getSelectedOptionText(
  //         formValue.second_input_value,
  //         this.projectFormSecondSite()
  //       ),
  //       recaptchaToken: token,
  //     };

  //     // Submit to server
  //     this.projectsService.submitProjectForm(transformedValue).subscribe({
  //       next: (res: any) => {
  //         console.log(res);
  //         if (res?.en_message) {
  //           this.toastr.success(res.en_message);
  //           this.submitMessage = res.en_message;
  //         } else if (res?.ar_message) {
  //           this.toastr.success(res.ar_message);
  //           this.submitMessage = res.ar_message;
  //         } else {
  //           this.toastr.success(
  //             this.translateService.instant('project.form.success')
  //           );
  //           this.submitMessage = this.translateService.instant(
  //             'project.form.success'
  //           );
  //         }
  //         this.contactForm.reset();
  //       },
  //       error: (error: any) => {
  //         console.error('Form submission error:', error);
  //         this.submitMessage =
  //           this.translateService.instant('project.form.error');
  //         this.toastr.error(error.error?.message || 'An error occurred');
  //       },
  //       complete: () => {
  //         this.isSubmitting = false;
  //       },
  //     });
  //   } catch (error) {
  //     console.error('reCAPTCHA error:', error);
  //     this.submitMessage = this.translateService.instant('project.form.error');
  //     this.isSubmitting = false;
  //   }
  // }

  onSubmit() {
    if (this.contactForm.invalid) {
      this.contactForm.markAllAsTouched();
      return;
    }

    this.isSubmitting = true;
    this.submitMessage = '';
    // Transform form values to send actual text instead of IDs
    const formValue = this.contactForm.value;
    const transformedValue = {
      ...formValue,
      project_id: this.projectFormFirstSite()[0].project_id,
      first_input_value: this.getSelectedOptionText(
        formValue.first_input_value,
        this.projectFormFirstSite()
      ),
      second_input_value: this.getSelectedOptionText(
        formValue.second_input_value,
        this.projectFormSecondSite()
      ),
    };

    // Submit to server
    this.projectsService.submitProjectForm(transformedValue).subscribe({
      next: (res: any) => {
        console.log(res);
        if (res?.en_message) {
          this.toastr.success(res.en_message);
          this.submitMessage = res.en_message;
        } else if (res?.ar_message) {
          this.toastr.success(res.ar_message);
          this.submitMessage = res.ar_message;
        } else {
          this.toastr.success(
            this.translateService.instant('project.form.success')
          );
          this.submitMessage = this.translateService.instant(
            'project.form.success'
          );
        }
        this.contactForm.reset();
      },
      error: (error: any) => {
        console.error('Form submission error:', error);
        this.submitMessage =
          this.translateService.instant('project.form.error');
        this.toastr.error(error.error?.message || 'An error occurred');
      },
      complete: () => {
        this.isSubmitting = false;
      },
    });

    // catch (error) {
    //   console.error('reCAPTCHA error:', error);
    //   this.submitMessage = this.translateService.instant('project.form.error');
    //   this.isSubmitting = false;
    // }
  }

  /**
   * Get the display text for a selected option by its ID
   * @param selectedId - The selected option ID
   * @param options - The array of options to search in
   * @returns The display text (ar_input_info) or empty string if not found
   */
  private getSelectedOptionText(
    selectedId: string,
    options: ProjectFormFirstSite[] | ProjectFormSecondSite[]
  ): string {
    if (!selectedId || !options) {
      return '';
    }

    const selectedOption = options.find(
      (option) => option.id.toString() === selectedId
    );

    return selectedOption?.input_info || '';
  }
}
