import { Component, inject, signal } from '@angular/core';
import { RouterLink } from '@angular/router';
import { AuthApi } from '../auth-api';

@Component({
  selector: 'app-login',
  imports: [RouterLink],
  templateUrl: './login.html',
})
export class Login {
  private authApi = inject(AuthApi);

  errorMessage = signal('');
  successMessage = signal('');

  onSubmit(event: Event, username: string, password: string) {
    event.preventDefault();

    this.errorMessage.set('');
    this.successMessage.set('');

    this.authApi.login(username, password).subscribe({
      next: () => {
        this.successMessage.set('You are logged in!')
        // TODO: redirect to courses. Make sure to protect it.
      },
      error: (err) => {
        console.log(err.status, err.error);
        this.errorMessage.set('Could not log in. Check your email and password.')
      },
    });
  }
}