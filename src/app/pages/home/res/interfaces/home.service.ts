import { HttpClient } from '@angular/common/http';
import { inject, Injectable } from '@angular/core';
import { apiUrl } from '@core/env/env';
import { IHomeData } from './home';

@Injectable({
  providedIn: 'root',
})
export class HomeService {
  private http = inject(HttpClient);

  homeData(lang: string) {
    return this.http.get<IHomeData>(`${apiUrl}api/${lang}/home`);
  }
}
