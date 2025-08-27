import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { apiUrl } from '@core/env/env';
import { CareerDetailsResponse, CareerRes } from './career';

@Injectable({
  providedIn: 'root',
})
export class CareerService {
  constructor(private http: HttpClient) {}

  getCareers(lang: string) {
    return this.http.get<CareerRes>(`${apiUrl}api/${lang}/career`);
  }
  getCareerDetails(lang: string, slug: string) {
    return this.http.get<CareerDetailsResponse>(
      `${apiUrl}api/${lang}/career/${slug}`
    );
  }

  submitApplication(data: any) {
    const formData = new FormData();
    formData.append('name', data.name);
    formData.append('email', data.email);
    formData.append('phone', data.phone);
    formData.append('address', data.address);
    formData.append('experience', data.experience);
    formData.append('current_salary', data.current_salary);
    formData.append('expected_salary', data.expected_salary);
    formData.append('cv_file', data.cv_file);
    formData.append('cover_letter', data.cover_letter);
    return this.http.post(`${apiUrl}api/submit-career-form`, formData);
  }
}
