import { Component, ChangeDetectionStrategy, inject, signal } from '@angular/core';
import { Router, RouterModule } from '@angular/router';
import { AuthService } from '../../services/auth.service';
import { CommonModule } from '@angular/common';
import { ModalService } from '../../services/modal.service';

@Component({
  selector: 'app-register',
  templateUrl: './register.component.html',
  changeDetection: ChangeDetectionStrategy.OnPush,
  standalone: true,
  imports: [CommonModule, RouterModule]
})
export class RegisterComponent {
  authService = inject(AuthService);
  router = inject(Router);
  modalService = inject(ModalService);

  name = signal('');
  email = signal('');
  password = signal('');
  isLoading = signal(false);
  error = signal('');

  async register() {
    this.isLoading.set(true);
    this.error.set('');
    try {
      await this.authService.register({
        name: this.name(),
        email: this.email(),
        password: this.password()
      });
      this.modalService.openSuccess({
        title: 'Usuário registrado com sucesso!',
        onConfirm: () => this.router.navigate(['/users']),
      });
    } catch (err: any) {
      this.error.set(err?.error?.message || 'Falha ao registrar. Tente novamente.');
    } finally {
      this.isLoading.set(false);
    }
  }
}
