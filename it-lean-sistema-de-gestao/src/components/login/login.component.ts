import { Component, ChangeDetectionStrategy, inject, signal } from '@angular/core';
import { Router, RouterModule } from '@angular/router';
import { AuthService } from '../../services/auth.service';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-login',
  templateUrl: './login.component.html',
  changeDetection: ChangeDetectionStrategy.OnPush,
  standalone: true,
  imports: [CommonModule, RouterModule]
})
export class LoginComponent {
  authService = inject(AuthService);
  router = inject(Router);

  email = signal('');
  password = signal('');
  isLoading = signal(false);
  error = signal('');

  async login() {
    this.isLoading.set(true);
    this.error.set('');
    const success = await this.authService.login(this.email(), this.password());
    this.isLoading.set(false);
    if (success) {
      this.router.navigate(['/users']);
    } else {
      this.error.set('Usuário ou senha inválidos.');
    }
  }
}
