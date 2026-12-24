import { Component, inject, signal } from '@angular/core';
import { RouterLink, Router } from '@angular/router';
import { AuthApi } from '../auth-api';
import { ErrorCode, getDefaultErrorMessage, logApiError } from '../../../shared/error-codes';
import { HttpErrorResponse } from '@angular/common/http';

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
      error: (err: HttpErrorResponse) => {
        logApiError(err);
        const code = err.error?.code;
        if (code === ErrorCode.UserNotFound || code === ErrorCode.PasswordIncorrect) {
          this.errorMessage.set('Wrong username or password.');
          return;
        }
        this.errorMessage.set(getDefaultErrorMessage(err));
      },
    });
  }
}