import { Component, ChangeDetectionStrategy, inject, signal } from '@angular/core';
import { CommonModule } from '@angular/common';
import { AuthService } from '../../services/auth.service';

@Component({
  selector: 'app-profile',
  templateUrl: './profile.component.html',
  changeDetection: ChangeDetectionStrategy.OnPush,
  standalone: true,
  imports: [CommonModule],
})
export class ProfileComponent {
  authService = inject(AuthService);
  user = this.authService.currentUser;

  objectEntries(obj: any): [string, any][] {
    if (!obj) return [];
    // Exclude password from being displayed
    const { password, ...rest } = obj;
    return Object.entries(rest);
  }

  formatHeader(key: string): string {
    if (!key) return '';
    const result = key.replace(/_/g, ' ').replace(/([A-Z])/g, ' $1');
    return (result.charAt(0).toUpperCase() + result.slice(1)).trim();
  }
}
