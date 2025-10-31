import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { AuthService } from '../../services/auth.service';

@Component({
  selector: 'app-login',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './login.component.html'
})
export class LoginComponent {
  email = '';
  password = '';
  loading = false;
  error = '';

  constructor(private authService: AuthService) {}

  onSubmit(): void {
    if (this.loading) return;

    this.loading = true;
    this.error = '';

    this.authService.login(this.email, this.password).subscribe({
      next: (success) => {
        this.loading = false;
        if (!success) {
          this.error = 'Invalid email or password. Please try again.';
        }
      },
      error: (err) => {
        this.loading = false;
        this.error = 'An error occurred. Please try again.';
        console.error('Login error:', err);
      }
    });
  }

  tryCredentials(email: string, password: string): void {
    this.email = email;
    this.password = password;
    this.onSubmit();
  }
}
