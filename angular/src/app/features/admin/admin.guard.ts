import { HttpClient } from '@angular/common/http';
import { inject } from '@angular/core';
import { CanActivateFn, Router } from '@angular/router';
import { catchError, map, of } from 'rxjs';

export const adminGuard: CanActivateFn = () => {
  const router = inject(Router);

  return inject(HttpClient).get<{ role: string }>('/api/me').pipe(
    map((user) => (user.role === 'Admin' ? true : router.parseUrl('/'))),
    catchError(() => of(router.parseUrl('/login'))),
  );
};