
import { Component, ChangeDetectionStrategy, inject, computed } from '@angular/core';
import { ModalService } from '../../services/modal.service';

@Component({
  selector: 'app-modal',
  templateUrl: './modal.component.html',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class ModalComponent {
  modalService = inject(ModalService);
  state = this.modalService.state;

  // Helper function to use Object.entries in the template
  objectEntries(obj: any): [string, any][] {
    return Object.entries(obj || {});
  }

  formatHeader(key: string): string {
    if (!key) return '';
    const result = key.replace(/_/g, ' ').replace(/([A-Z])/g, ' $1');
    return (result.charAt(0).toUpperCase() + result.slice(1)).trim();
  }
}
