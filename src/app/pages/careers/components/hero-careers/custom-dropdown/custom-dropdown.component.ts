import { CommonModule } from '@angular/common';
import {
  Component,
  effect,
  ElementRef,
  HostListener,
  input,
  output,
  signal,
} from '@angular/core';
import { FormsModule } from '@angular/forms';

export interface DropdownOption {
  label: string;
  value: string;
}

@Component({
  selector: 'app-custom-dropdown',
  standalone: true,
  imports: [CommonModule, FormsModule],
  template: `
    <div class="relative w-full">
      <button
        type="button"
        (click)="toggleDropdown()"
        [class]="dropdownClasses()"
        class="w-full p-[10px] border-none outline-none text-left flex items-center justify-between focus:ring-2 focus:ring-primary focus:ring-opacity-50 rounded-md"
        [attr.aria-expanded]="isOpen()"
        [attr.aria-haspopup]="true"
        [attr.aria-label]="selectedOption()?.label || placeholder()"
      >
        <span [class.text-gray-500]="!selectedOption()">
          {{ selectedOption()?.label || placeholder() }}
        </span>
        <svg
          class="w-4 h-4 transition-transform duration-300 ease-in-out flex-shrink-0"
          [class.rotate-180]="isOpen()"
          fill="none"
          stroke="currentColor"
          viewBox="0 0 24 24"
          xmlns="http://www.w3.org/2000/svg"
        >
          <path
            stroke-linecap="round"
            stroke-linejoin="round"
            stroke-width="2"
            d="M19 9l-7 7-7-7"
          ></path>
        </svg>
      </button>

      <div
        *ngIf="isOpen()"
        class="absolute top-full left-0 w-full bg-white border border-gray-200 rounded-lg shadow-lg z-50 overflow-hidden mt-1"
        [class]="dropdownMenuClasses()"
        role="listbox"
        [attr.aria-label]="placeholder()"
      >
        <div
          *ngFor="let option of options(); trackBy: trackByValue; let i = index"
          (click)="selectOption(option)"
          class="px-4 py-3 hover:bg-gray-100 cursor-pointer transition-colors duration-200 ease-in-out border-b border-gray-100 last:border-b-0"
          [class.bg-primary]="selectedOption()?.value === option.value"
          [class.text-white]="selectedOption()?.value === option.value"
          [class.hover:bg-primary]="selectedOption()?.value === option.value"
          role="option"
          [attr.aria-selected]="selectedOption()?.value === option.value"
          [attr.tabindex]="0"
        >
          {{ option.label }}
        </div>
      </div>
    </div>
  `,
  styles: [
    `
      .dropdown-enter {
        animation: slideDown 0.3s cubic-bezier(0.4, 0, 0.2, 1);
      }

      .dropdown-mobile {
        animation: slideUp 0.3s cubic-bezier(0.4, 0, 0.2, 1);
      }

      @keyframes slideDown {
        from {
          opacity: 0;
          transform: translateY(-8px) scaleY(0.95);
        }
        to {
          opacity: 1;
          transform: translateY(0) scaleY(1);
        }
      }

      @keyframes slideUp {
        from {
          opacity: 0;
          transform: translateY(8px) scaleY(0.95);
        }
        to {
          opacity: 1;
          transform: translateY(0) scaleY(1);
        }
      }

      .dropdown-menu {
        transform-origin: top;
      }

      .dropdown-menu-mobile {
        transform-origin: bottom;
      }
    `,
  ],
})
export class CustomDropdownComponent {
  // Inputs
  options = input.required<DropdownOption[]>();
  placeholder = input<string>('Select an option');
  value = input<string>('');
  isMobile = input<boolean>(false);

  // Outputs
  valueChange = output<string>();

  // Signals
  isOpen = signal(false);
  selectedOption = signal<DropdownOption | null>(null);

  constructor(private elementRef: ElementRef) {
    // Effect to update selected option when value input changes
    effect(() => {
      const currentValue = this.value();
      const option = this.options().find((opt) => opt.value === currentValue);
      this.selectedOption.set(option || null);
    });
  }

  @HostListener('document:click', ['$event'])
  onDocumentClick(event: Event): void {
    if (!this.elementRef.nativeElement.contains(event.target as Node)) {
      this.isOpen.set(false);
    }
  }

  @HostListener('keydown.escape')
  onEscapeKey(): void {
    this.isOpen.set(false);
  }

  toggleDropdown(): void {
    this.isOpen.update((open) => !open);
  }

  selectOption(option: DropdownOption): void {
    this.selectedOption.set(option);
    this.valueChange.emit(option.value);
    this.isOpen.set(false);
  }

  trackByValue(index: number, option: DropdownOption): string {
    return option.value;
  }

  dropdownClasses(): string {
    return this.isMobile() ? 'bg-transparent' : 'bg-transparent';
  }

  dropdownMenuClasses(): string {
    const baseClasses = 'dropdown-menu';
    const animationClass = this.isMobile()
      ? 'dropdown-mobile dropdown-menu-mobile'
      : 'dropdown-enter';

    return `${baseClasses} ${animationClass}`;
  }
}
