import { Component } from '@angular/core';

@Component({
  selector: 'app-projects-skeleton',
  standalone: true,
  template: `
    <div class="bg-gray-50 py-16">
      <div class="container mx-auto">
        <!-- Title Skeleton -->
        <div class="text-center mb-12">
          <div class="h-8 bg-gray-200 rounded w-96 mx-auto animate-pulse"></div>
        </div>

        <!-- Tabs Skeleton -->
        <div class="gallery-tabs">
          <ul class="flex justify-center flex-wrap gap-2 mb-12">
            @for (tab of [1, 2, 3, 4]; track tab) {
            <li>
              <div class="h-12 bg-gray-200 rounded-lg w-32 animate-pulse"></div>
            </li>
            }
          </ul>

          <!-- Main Content Skeleton -->
          <div class="tab-content">
            <div class="tab-pane active mt-12">
              <div class="bg-white rounded-lg shadow-lg overflow-hidden">
                <div class="flex flex-col lg:flex-row">
                  <!-- Text Content Skeleton -->
                  <div class="lg:w-5/12 p-8 lg:p-12">
                    <div class="h-full flex flex-col">
                      <!-- Title Skeleton -->
                      <div
                        class="h-8 bg-gray-200 rounded w-3/4 mb-6 animate-pulse"
                      ></div>

                      <!-- Description Skeleton -->
                      <div class="space-y-3 flex-grow">
                        <div
                          class="h-4 bg-gray-200 rounded w-full animate-pulse"
                        ></div>
                        <div
                          class="h-4 bg-gray-200 rounded w-5/6 animate-pulse"
                        ></div>
                        <div
                          class="h-4 bg-gray-200 rounded w-4/5 animate-pulse"
                        ></div>
                        <div
                          class="h-4 bg-gray-200 rounded w-3/4 animate-pulse"
                        ></div>
                      </div>
                    </div>
                  </div>

                  <!-- Image Skeleton -->
                  <div class="lg:w-7/12">
                    <div
                      class="w-full h-full bg-gray-200 max-h-[500px] animate-pulse"
                    ></div>
                  </div>
                </div>
              </div>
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
export class ProjectsSkeletonComponent {}
