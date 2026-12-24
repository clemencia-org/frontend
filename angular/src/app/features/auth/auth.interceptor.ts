import { HttpErrorResponse, HttpInterceptorFn, HttpRequest } from '@angular/common/http';
import { inject } from '@angular/core';
import { Router } from '@angular/router';
import { catchError, switchMap, throwError } from 'rxjs';
import { AuthApi } from './auth-api';

const PUBLIC_URLS = ['/api/auth/login', '/api/auth/register', '/api/auth/refresh'];

function addToken(req: HttpRequest<unknown>) {
  const token = localStorage.getItem('token');
  return token ? req.clone({ setHeaders: { Authorization: `Bearer ${token}` } }) : req;
}

export const authInterceptor: HttpInterceptorFn = (req, next) => {
  const authApi = inject(AuthApi);
  const router = inject(Router);

  if (!req.url.startsWith('/api/') || PUBLIC_URLS.includes(req.url)) {
    return next(req);
  }

  return next(addToken(req)).pipe(
    catchError((err: HttpErrorResponse) => {
      if (err.status !== 401) {
        return throwError(() => err);
      }

      // the access token is not valid: ask for a new one
      return authApi.refresh().pipe(
        catchError((refreshError) => {
          localStorage.removeItem('token');
          router.navigate(['/login']);
          return throwError(() => refreshError);
        }),
        switchMap(() => next(addToken(req))),
      );
    }),
  );
};