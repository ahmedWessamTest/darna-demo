import { AsyncPipe, CommonModule } from '@angular/common';
import {
  Component,
  computed,
  effect,
  inject,
  Input,
  signal,
} from '@angular/core';
import { FormsModule } from '@angular/forms';
import { RouterLink } from '@angular/router';
import { LanguageService } from '@core/services/lang/language.service';
import { TranslateModule } from '@ngx-translate/core';
import { Career } from '../../res/career';

@Component({
  selector: 'app-hero-careers',
  imports: [CommonModule, FormsModule, RouterLink, AsyncPipe, TranslateModule],
  templateUrl: './hero-careers.component.html',
  styleUrl: './hero-careers.component.css',
})
export class HeroCareersComponent {
  // Convert jobVacancies to a signal for reactivity
  private readonly _jobVacancies = signal<Career[]>([]);

  // Input setter to update the signal
  @Input({ required: true })
  set jobVacancies(value: Career[]) {
    this._jobVacancies.set(value || []);
  }

  get jobVacancies(): Career[] {
    return this._jobVacancies();
  }

  // Loading state input
  @Input() isLoading = true;

  searchTerm = signal('');

  currentLang = inject(LanguageService).getLanguage();

  // Now filteredJobs will be properly reactive to both signals
  filteredJobs = computed(() => {
    const jobs = this._jobVacancies();
    const term = this.searchTerm().toLowerCase();

    if (!term) return jobs;

    return jobs.filter(
      (job) =>
        job.title.toLowerCase().includes(term) ||
        job.location.toLowerCase().includes(term) ||
        job.category_name.toLowerCase().includes(term) ||
        job.type.toLowerCase().includes(term)
    );
  });

  // Optional: Use effect instead of ngOnChanges for debugging
  constructor() {
    effect(() => {
      console.log('Job vacancies updated:', this._jobVacancies());
    });
  }
  onSearchChange(event: Event): void {
    if (event.target instanceof HTMLInputElement) {
      this.searchTerm.set(event.target.value);
    }
  }
}
