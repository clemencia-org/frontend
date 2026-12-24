import { Component } from '@angular/core';
import { RouterLink, Router } from '@angular/router';
import { inject, signal } from '@angular/core';
import { AuthApi } from '../auth-api';
import { ErrorCode, getDefaultErrorMessage, logApiError } from '../../../shared/error-codes';
import { HttpErrorResponse } from '@angular/common/http';

@Component({
  imports: [RouterLink],
  selector: 'app-register',
  styleUrl: './register.css',
  templateUrl: './register.html',
})
export class Register {
  private authApi = inject(AuthApi);
  private router = inject(Router);

  errorMessage = signal('');
  successMessage = signal('');

  onSubmit(event: Event, username: string, email: string, password: string, confirmPassword: string) {
    event.preventDefault();

    this.errorMessage.set('');
    this.successMessage.set('');

    if(password !== confirmPassword) {
      this.errorMessage.set('Passwords do not match.');
      return;
    }

    this.authApi.register(username, email, password).subscribe({
      next: () => this.router.navigate(['/courses']),
      error: (err: HttpErrorResponse) => {
        logApiError(err);
        if (err.error?.code === ErrorCode.UsernameAlreadyExists) {
          this.errorMessage.set('This username is already taken.');
          return;
        }
        this.errorMessage.set(getDefaultErrorMessage(err));
      },
    });
  }
}