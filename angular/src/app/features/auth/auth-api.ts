import { HttpClient } from '@angular/common/http';
import { inject, Injectable } from '@angular/core';
import { finalize, Observable, shareReplay, tap } from 'rxjs';

type AuthResponse = { token: string; user: { id: number } }; // login and register
type RefreshResponse = { token: string };

@Injectable({ providedIn: 'root' })
export class AuthApi {
  private http = inject(HttpClient);
  private refreshRequest?: Observable<RefreshResponse>;

  register(username: string, email: string, password: string) {
    const body = { username, email, password };
    return this.saveSession(this.http.post<AuthResponse>('/api/auth/register', body));
  }

  login(username: string, password: string, staySignedIn: boolean) {
    const body = { username, password, stay_signed_in: staySignedIn };
    return this.saveSession(this.http.post<AuthResponse>('/api/auth/login', body));
  }

  logout() {
    return this.http.post('/api/auth/logout', {}).pipe(
      tap(() => {
        localStorage.removeItem('token');
        localStorage.removeItem('userId');
      }),
    );
  }

  refresh() {
    const body = { user_id: Number(localStorage.getItem('userId')) };

    this.refreshRequest ??= this.http.post<RefreshResponse>('/api/auth/refresh', body).pipe(
      tap((res) => localStorage.setItem('token', res.token)),
      finalize(() => (this.refreshRequest = undefined)),
      shareReplay(1),
    );
    return this.refreshRequest;
  }

  // saves what we need after login or register
  private saveSession(request: Observable<AuthResponse>) {
    return request.pipe(
      tap((res) => {
        localStorage.setItem('token', res.token);
        localStorage.setItem('userId', String(res.user.id));
      }),
    );
  }
}