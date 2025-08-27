import { inject } from '@angular/core';
import { ResolveFn, Router } from '@angular/router';
import { LanguageService } from '@core/services/lang/language.service';
import { catchError, EMPTY, switchMap } from 'rxjs';
import { BlogService } from './services/blog.service';

export const blogResolver: ResolveFn<any> = (route, state) => {
  const blogService = inject(BlogService);
  const currentLang = inject(LanguageService).getLanguage();
  const router = inject(Router);

  return currentLang.pipe(
    switchMap((lang) => blogService.getBlogDetails(lang, route.params['slug'])),
    catchError((error) => {
      currentLang.pipe().subscribe((lang) => {
        console.log(lang);
        // Redirect to hoe page
        router.navigate(['/', lang]);
      });
      return EMPTY;
    })
  );
};
