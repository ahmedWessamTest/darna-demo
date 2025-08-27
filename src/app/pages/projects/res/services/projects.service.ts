import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { apiUrl } from '@core/env/env';
import { IProjects } from '../interfaces';
import { IProject } from '../interfaces/project';

@Injectable({
  providedIn: 'root',
})
export class ProjectsService {
  constructor(private http: HttpClient) {}

  getProjects(lang: string) {
    return this.http.get<IProjects>(`${apiUrl}api/${lang}/projects`);
  }

  getProject(lang: string, id: number) {
    return this.http.get<IProject>(`${apiUrl}api/${lang}/project/${id}`);
  }
  submitProjectForm(data: any) {
    return this.http.post(`${apiUrl}api/submit-project-form`, data);
  }
}
