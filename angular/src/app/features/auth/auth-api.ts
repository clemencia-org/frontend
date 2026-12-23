import { HttpClient } from '@angular/common/http';
import { inject, Injectable } from '@angular/core';
import { tap } from 'rxjs';

@Injectable({ providedIn: 'root' })
export class AuthApi {
  private http = inject(HttpClient);

  register(username: string, email: string, password: string) {
    return this.http.post('/api/register', { username, email, password });
  }

  login(username: string, password: string) {
    return this.http
                .post<{token: string}>('/api/login', { username, password })
                .pipe(tap((response) => localStorage.setItem('token', response.token)));
  }
}