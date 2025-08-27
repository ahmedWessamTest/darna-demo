import { CommonModule } from '@angular/common';
import { Component } from '@angular/core';

@Component({
  selector: 'app-about-skeleton',
  standalone: true,
  imports: [CommonModule],
  template: `
    <div class="container mx-auto px-4 py-16 animate-pulse">
      <!-- About Content Grid -->
      <div class="grid md:grid-cols-2 gap-8 items-center">
        <!-- Left side - Image skeleton -->
        <div class="aspect-video bg-gray-200 rounded-lg"></div>
        <!-- Right side - Content skeleton -->
        <div class="aspect-video bg-gray-200 rounded-lg"></div>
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
export class AboutSkeletonComponent {}
