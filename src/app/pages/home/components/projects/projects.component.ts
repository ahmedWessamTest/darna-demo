import { AsyncPipe, NgClass } from '@angular/common';
import {
  Component,
  inject,
  Input,
  OnChanges,
  OnInit,
  SimpleChanges,
} from '@angular/core';
import { RouterLink } from '@angular/router';
import { apiUrl } from '@core/env/env';
import { LanguageService } from '@core/services/lang/language.service';
import { TranslateModule } from '@ngx-translate/core';
import { Project } from '../../res/interfaces/home';

@Component({
  selector: 'app-projects',
  imports: [TranslateModule, NgClass, RouterLink, AsyncPipe],
  templateUrl: './projects.component.html',
  styleUrl: './projects.component.css',
})
export class ProjectsComponent implements OnInit, OnChanges {
  @Input({ required: true }) projects: Project[] = [];
  sortedProjects: Project[] = [];
  specificProject: Project = {} as Project;
  currentLanguage = inject(LanguageService).getLanguage();
  baseUrl = apiUrl;

  ngOnInit(): void {
    this.initializeProject();
  }

  ngOnChanges(changes: SimpleChanges): void {
    if (changes['projects'] && changes['projects'].currentValue) {
      this.initializeProject();
    }
  }

  private initializeProject(): void {
    if (this.projects && this.projects.length > 0) {
      this.sortProjects();
      this.getProject(2);
    }
  }

  private sortProjects(): void {
    this.sortedProjects = [...this.projects].sort((a, b) => {
      if (a.id === 2) return -1;
      if (b.id === 2) return 1;
      return 0;
    });
  }

  getProject(id = 2): void {
    if (!this.projects || this.projects.length === 0) {
      return;
    }

    const project = this.projects.find((project) => project.id === id);

    if (project) {
      this.specificProject = project;
    } else {
      // Fallback to first project if specified ID not found
      this.specificProject = this.projects[0];
    }

    console.log('Selected project:', this.specificProject);
  }
}
