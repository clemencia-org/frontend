import { Component, inject, signal } from '@angular/core';
import { RouterLink, Router } from '@angular/router';
import { AuthApi } from '../auth-api';

@Component({
  selector: 'app-login',
  imports: [RouterLink],
  templateUrl: './login.html',
})
export class Login {
  private authApi = inject(AuthApi);
  private router = inject(Router);

  errorMessage = signal('');
  successMessage = signal('');

  onSubmit(event: Event, username: string, password: string, staySignedIn: boolean) {
    event.preventDefault();

    this.errorMessage.set('');
    this.successMessage.set('');

    this.authApi.login(username, password, staySignedIn).subscribe({
      next: () => {
        this.router.navigate(['/courses']);
      },
      error: (err) => {
        console.log(err.status, err.error);
        this.errorMessage.set('Could not log in. Check your email and password.');
      },
    });
  }
}