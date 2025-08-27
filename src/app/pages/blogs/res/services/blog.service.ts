import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { apiUrl } from '@core/env/env';
import { IBlogList } from '../interfaces/blogs';

@Injectable({
  providedIn: 'root',
})
export class BlogService {
  constructor(private http: HttpClient) {}

  getAllBlogs(lang: string, page: number = 1) {
    return this.http.get<IBlogList>(`${apiUrl}api/${lang}/blog?page=${page}`);
  }

  getBlogDetails(lang: string, slug: string) {
    return this.http.get<any>(`${apiUrl}api/${lang}/blog/${slug}`);
  }
}
