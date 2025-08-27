import { Component, Input, computed, signal } from '@angular/core';

@Component({
  selector: 'app-card-skeleton',
  standalone: true,
  template: `
    <section class="contact-section">
      <div class="container mx-auto">
        <section class="py-8">
          <div class="grid grid-cols-1 lg:grid-cols-3 gap-6 p-6">
            @for (item of skeletonItems(); track $index) {
            <div class="p-6 rounded-lg border border-gray-200 animate-pulse">
              <!-- Service Icon Skeleton -->
              <div class="h-[400px] bg-gray-200 rounded-md mx-auto mb-4"></div>

              <!-- Service Title Skeleton -->
              <div class="h-6 bg-gray-200 w-40 mx-auto mb-4 rounded"></div>

              <!-- Service Description Skeleton -->
              <div class="space-y-2">
                <div class="h-4 bg-gray-200 w-full rounded"></div>
                <div class="h-4 bg-gray-200 w-3/4 mx-auto rounded"></div>
                <div class="h-4 bg-gray-200 w-3/4 mx-auto rounded"></div>
                <div class="h-4 bg-gray-200 w-3/4 mx-auto rounded"></div>
              </div>
            </div>
            }
          </div>
        </section>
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
export class CardSkeletonComponent {
  // Signal for reactive count
  private readonly _numberOfCard = signal<number>(3);

  // Input setter to update the signal
  @Input({ required: true })
  set numberOfCard(value: number) {
    this._numberOfCard.set(Math.max(0, value || 3)); // Ensure positive number, default to 3
  }

  get numberOfCard(): number {
    return this._numberOfCard();
  }

  // Computed array for template iteration
  readonly skeletonItems = computed(() =>
    Array.from({ length: this._numberOfCard() }, (_, index) => index)
  );
}
