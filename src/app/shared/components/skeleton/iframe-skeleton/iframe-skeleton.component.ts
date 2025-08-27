import { CommonModule } from '@angular/common';
import { Component } from '@angular/core';

@Component({
  selector: 'app-iframe-skeleton',
  standalone: true,
  imports: [CommonModule],
  template: `
    <div class="w-full h-64 bg-gray-200 animate-pulse rounded-lg"></div>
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
export class IframeSkeletonComponent {}
