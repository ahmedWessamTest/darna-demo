import { HttpClient } from '@angular/common/http';
import { inject, Injectable } from '@angular/core';
import { apiUrl } from '@core/env/env';
import { Observable } from 'rxjs';
import { IContactUsData } from './contact-us';

@Injectable({
  providedIn: 'root',
})
export class ContactUsService {
  private readonly http = inject(HttpClient);

  getContactUsData(lang: string): Observable<IContactUsData> {
    return this.http.get<IContactUsData>(`${apiUrl}api/${lang}/contact`);
  }

  sendContactUsData(data: any): Observable<any> {
    return this.http.post(`${apiUrl}api/submit-contact-form`, data);
  }
}
