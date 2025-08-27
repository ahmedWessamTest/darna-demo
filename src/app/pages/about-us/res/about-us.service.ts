import { HttpClient } from '@angular/common/http';
import { inject, Injectable } from '@angular/core';
import { apiUrl } from '@core/env/env';
import { IAboutUsData } from './index';

@Injectable({
  providedIn: 'root',
})
export class AboutUsService {
  private http = inject(HttpClient);

  getAboutUsData(lang: string) {
    console.log('call about us');
    return this.http.get<IAboutUsData>(`${apiUrl}api/${lang}/about`);
  }
}
