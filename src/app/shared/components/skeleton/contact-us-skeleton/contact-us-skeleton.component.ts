import { Component } from '@angular/core';

@Component({
  selector: 'app-contact-us-skeleton',
  standalone: true,
  template: `
    <section class="contact-section">
      <div>
        <!-- Contact Form Section Skeleton -->
        <div class="my-15">
          <div class="grid grid-cols-12 gap-4">
            <!-- Left Section: Form Skeleton -->
            <div class="col-span-12">
              <div class="animate-pulse">
                <!-- Full Name Fields -->
                <div
                  class="flex justify-between items-center gap-x-[23px] mb-[44px]"
                >
                  <!-- First Name -->
                  <div class="flex-grow-1 w-full">
                    <div class="h-6 bg-gray-200 w-32 mb-[23px] rounded"></div>
                    <div class="h-14 bg-gray-200 w-full rounded-[15px]"></div>
                  </div>
                  <!-- Last Name -->
                  <div class="flex-grow-1 w-full">
                    <div class="h-6 bg-gray-200 w-32 mb-[23px] rounded"></div>
                    <div class="h-14 bg-gray-200 w-full rounded-[15px]"></div>
                  </div>
                </div>

                <!-- Phone Number -->
                <div class="mb-[41px]">
                  <div class="h-6 bg-gray-200 w-40 mb-[23px] rounded"></div>
                  <div class="h-14 bg-gray-200 w-full rounded-[15px]"></div>
                </div>

                <!-- Email -->
                <div class="mb-[41px]">
                  <div class="h-6 bg-gray-200 w-32 mb-[23px] rounded"></div>
                  <div class="h-14 bg-gray-200 w-full rounded-[15px]"></div>
                </div>

                <!-- Message -->
                <div class="mb-[41px]">
                  <div class="h-6 bg-gray-200 w-36 mb-[23px] rounded"></div>
                  <div
                    class="h-[250px] bg-gray-200 w-full rounded-[15px]"
                  ></div>
                </div>

                <!-- Submit Button -->
                <div class="h-12 bg-gray-200 w-40 rounded-full"></div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  `,
  styles: [
    `
      :host {
        display: block;
      }

      .animate-pulse {
        animation: pulse 2s cubic-bezier(0.4, 0, 0.6, 1) infinite;
      }

      @keyframes pulse {
        0%,
        100% {
          opacity: 1;
        }
        50% {
          opacity: 0.5;
        }
      }
    `,
  ],
})
export class ContactUsSkeletonComponent {}
