import { HttpClient } from '@angular/common/http';
import { inject, Injectable } from '@angular/core';
import { apiUrl } from '@core/env/env';
import { Observable } from 'rxjs';
import { PrivacyPolicy } from './privacy';

@Injectable({
  providedIn: 'root',
})
export class PrivacyService {
  private http = inject(HttpClient);

  getPrivacyPolicy(lang: string): Observable<PrivacyPolicy> {
    return this.http.get<PrivacyPolicy>(`${apiUrl}api/${lang}/privacy`);
  }
}
