import { Component, ChangeDetectionStrategy, inject, computed } from '@angular/core';
import { Router, RouterModule, NavigationEnd } from '@angular/router';
import { filter } from 'rxjs/operators';
import { toSignal } from '@angular/core/rxjs-interop';
import { AuthService } from './services/auth.service';
import { ModalComponent } from './components/modal/modal.component';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-root',
  templateUrl: './app.component.html',
  changeDetection: ChangeDetectionStrategy.OnPush,
  standalone: true,
  imports: [RouterModule, ModalComponent, CommonModule]
})
export class AppComponent {
  authService = inject(AuthService);
  router = inject(Router);

  isLoggedIn = this.authService.isLoggedIn;
  
  private currentUrl$ = this.router.events.pipe(
    filter((event): event is NavigationEnd => event instanceof NavigationEnd)
  );
  
  currentUrl = toSignal(this.currentUrl$, { initialValue: new NavigationEnd(0, this.router.url, this.router.url) });

  activeRoute = computed(() => this.currentUrl().url.split('/')[1] || 'users');

  navItems = [
    { path: 'users', label: 'Users', auth: true },
    { path: 'tasks', label: 'Tasks', auth: true },
    { path: 'profile', label: 'Profile', auth: true },
    { path: 'upload', label: 'Upload', auth: true },
    { path: 'register', label: 'Register', auth: true } // Alterado para auth: true
  ];

  logout() {
    this.authService.logout();
    this.router.navigate(['/login']);
  }
}
