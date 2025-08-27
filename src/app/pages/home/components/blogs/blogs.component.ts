import { AsyncPipe } from '@angular/common';
import { Component, inject, Input } from '@angular/core';
import { RouterLink } from '@angular/router';
import { apiUrl } from '@core/env/env';
import { LanguageService } from '@core/services/lang/language.service';
import { TranslateModule } from '@ngx-translate/core';
import { Blog } from '../../res/interfaces/home';
@Component({
  selector: 'app-blogs',
  imports: [RouterLink, TranslateModule, AsyncPipe],
  templateUrl: './blogs.component.html',
  styleUrl: './blogs.component.css',
})
export class BlogsComponent {
  baseUrl = apiUrl;
  @Input({ required: true }) blogs: Blog[] = [];

  currentLang = inject(LanguageService).getLanguage();

  ngOnInit(): void {
    console.log(this.blogs);
  }
  // blogs: { title: string; image: string; date: string }[] = [
  //   {
  //     title: 'Darna’s Developments',
  //     image: '/img/blog/blog-img1.webp',
  //     date: 'August 01, 2024',
  //   },
  //   {
  //     title: 'Everything You Need to Know About Darna',
  //     image: '/img/blog/blog-img2.webp',
  //     date: 'August 01, 2024',
  //   },
  //   {
  //     title: 'Darna’s Step-by-Step Development Approach',
  //     image: '/img/blog/blog-img3.webp',
  //     date: 'August 01, 2024',
  //   },
  // ];
}
