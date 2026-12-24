import { Component } from '@angular/core';
import { RouterLink } from '@angular/router';
import { FeatureCard } from './feature-card/feature-card';
import { inject, signal } from '@angular/core';
import { AuthApi } from '../auth/auth-api';
import { logApiError } from '../../shared/error-codes';

@Component({
  imports: [RouterLink, FeatureCard],
  selector: 'app-home',
  styleUrl: './home.css',
  templateUrl: './home.html',
})
export class Home {
  private authApi = inject(AuthApi);

  loggedIn = signal(!!localStorage.getItem('token'));

  logOut() {
    this.authApi.logout().subscribe({
      next: () => this.loggedIn.set(false),
      error: (err) => logApiError(err),
    });
  }
}
