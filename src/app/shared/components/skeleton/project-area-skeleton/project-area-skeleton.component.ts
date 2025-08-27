import { Component } from '@angular/core';

@Component({
  selector: 'app-project-area-skeleton',
  standalone: true,
  template: `
    <div class="container mx-auto">
      <div class="flex flex-col lg:flex-row pt-15 gap-15 pb-16">
        <!-- Image skeleton - left side -->
        <div class="w-full lg:w-1/2 mb-8 lg:mb-0">
          <div class="property-details-img">
            <div
              class="w-full h-100 bg-gray-200 animate-pulse rounded-lg"
            ></div>
          </div>
        </div>

        <!-- Content skeleton - right side -->
        <div class="w-full lg:w-1/2 lg:pl-12">
          <div class="flex flex-col gap-3 justify-between">
            <!-- Title skeleton -->
            <div class="mb-3">
              <div class="h-12 bg-gray-200 w-3/4 animate-pulse rounded"></div>
            </div>

            <!-- Description skeleton -->
            <div class="max-h-[400px] overflow-y-auto mb-6">
              <div class="space-y-3">
                <div class="h-4 bg-gray-200 w-full animate-pulse rounded"></div>
                <div
                  class="h-4 bg-gray-200 w-11/12 animate-pulse rounded"
                ></div>
                <div class="h-4 bg-gray-200 w-full animate-pulse rounded"></div>
                <div class="h-4 bg-gray-200 w-4/5 animate-pulse rounded"></div>
                <div class="h-4 bg-gray-200 w-full animate-pulse rounded"></div>
                <div class="h-4 bg-gray-200 w-3/4 animate-pulse rounded"></div>
                <div class="h-4 bg-gray-200 w-1/4 animate-pulse rounded"></div>
                <div class="h-4 bg-gray-200 w-1/4 animate-pulse rounded"></div>
                <div
                  class="h-4 bg-gray-200 w-11/12 animate-pulse rounded"
                ></div>
                <div class="h-4 bg-gray-200 w-1/4 animate-pulse rounded"></div>
                <div class="h-4 bg-gray-200 w-1/4 animate-pulse rounded"></div>
                <div class="h-4 bg-gray-200 w-5/6 animate-pulse rounded"></div>
              </div>
            </div>

            <!-- Buttons skeleton -->
            <div class="flex gap-3 justify-center items-center">
              <div
                class="grow-1 h-12 bg-gray-200 animate-pulse rounded-full flex-1"
              ></div>
              <div
                class="grow-1 h-12 bg-gray-200 animate-pulse rounded-full flex-1"
              ></div>
            </div>
          </div>
        </div>
      </div>
    </div>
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
export class ProjectAreaSkeletonComponent {}
