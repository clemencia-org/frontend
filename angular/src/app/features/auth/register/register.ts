import { Component } from '@angular/core';
import { RouterLink } from '@angular/router';
import { inject, signal } from '@angular/core';
import { AuthApi } from '../auth-api';
import { ErrorCode } from '../../../shared/error-codes';

@Component({
  imports: [RouterLink],
  selector: 'app-register',
  styleUrl: './register.css',
  templateUrl: './register.html',
})
export class Register {
  private authApi = inject(AuthApi);

  errorMessage = signal('');
  successMessage = signal('');

  onSubmit(event: Event, username: string, email: string, password: string) {
    event.preventDefault();

    this.errorMessage.set('');
    this.successMessage.set('');

    this.authApi.register(username, email, password).subscribe({
      next: () => this.successMessage.set('Account created! You can now log in.'),
      error: (err) => { 
        console.log(err.status, err.error);
        if(err.error?.code === ErrorCode.UsernameTaken) {
          this.errorMessage.set('This username is already taken.');
          return;
        }
        this.errorMessage.set('Something went wrong. Please try again.');
      },
    });
  }
}