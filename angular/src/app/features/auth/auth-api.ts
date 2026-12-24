import { HttpClient } from '@angular/common/http';
import { inject, Injectable } from '@angular/core';
import { finalize, Observable, shareReplay, tap } from 'rxjs';

type AuthResponse = { token: string };

@Injectable({ providedIn: 'root' })
export class AuthApi {
  private http = inject(HttpClient);
  private refreshRequest?: Observable<AuthResponse>;

  register(username: string, email: string, password: string) {
    const body = { username, email, password };
    return this.saveToken(this.http.post<AuthResponse>('/api/register', body));
  }

  login(username: string, password: string, staySignedIn: boolean) {
    const body = { username, password, stay_signed_in: staySignedIn };
    return this.saveToken(this.http.post<AuthResponse>('/api/login', body));
  }

  refresh() {
    this.refreshRequest ??= this.saveToken(
      this.http.post<AuthResponse>('/api/auth/refresh', {}),
    ).pipe(
      finalize(() => (this.refreshRequest = undefined)),
      shareReplay(1),
    );
    return this.refreshRequest;
  }

  private saveToken(request: Observable<AuthResponse>) {
    return request.pipe(tap((res) => localStorage.setItem('token', res.token)));
  }
}