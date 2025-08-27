import { HttpErrorResponse, HttpInterceptorFn } from '@angular/common/http';
import { catchError, retry, throwError, timer } from 'rxjs';

export const reCallApiInterceptor: HttpInterceptorFn = (req, next) => {
  const maxRetries = 2;
  const retryDelay = 1500; // 1500ms

  return next(req).pipe(
    catchError((error: HttpErrorResponse) => {
      // Only retry for network errors or 5xx server errors
      const shouldRetry =
        error.status === 0 || // Network error
        error.status >= 500; // Server error

      if (shouldRetry) {
        return throwError(() => error);
      }

      // For client errors (4xx), don't retry
      return throwError(() => error);
    }),
    retry({
      count: maxRetries,
      delay: () => timer(retryDelay),
    })
  );
};
