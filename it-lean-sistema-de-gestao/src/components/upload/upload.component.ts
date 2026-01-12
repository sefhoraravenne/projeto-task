import { Component, ChangeDetectionStrategy, inject, signal, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { DataService } from '../../services/data.service';
import { ModalService } from '../../services/modal.service';
import { AuthService } from '../../services/auth.service';

@Component({
  selector: 'app-upload',
  templateUrl: './upload.component.html',
  changeDetection: ChangeDetectionStrategy.OnPush,
  standalone: true,
  imports: [CommonModule],
})
export class UploadComponent implements OnInit {
  dataService = inject(DataService);
  modalService = inject(ModalService);
  authService = inject(AuthService);

  users = signal<any[]>([]);
  isLoading = signal(false);
  error = signal('');
  selectedFile = signal<File | null>(null);
  userIdToUpload = signal<string>('');

  ngOnInit() {
    this.loadUsers();
  }

  async loadUsers() {
    this.isLoading.set(true);
    try {
      this.users.set(await this.dataService.getData('users'));
    } catch (err) {
      this.error.set('Falha ao carregar usuários.');
    } finally {
      this.isLoading.set(false);
    }
  }

  onFileSelected(event: Event) {
    const input = event.target as HTMLInputElement;
    if (input.files && input.files[0]) {
      this.selectedFile.set(input.files[0]);
    }
  }

  async uploadAvatar() {
    if (!this.selectedFile() || !this.userIdToUpload()) {
      this.error.set('Por favor, selecione um arquivo e informe o ID do usuário.');
      return;
    }
    
    this.isLoading.set(true);
    this.error.set('');
    
    try {
      const userId = parseInt(this.userIdToUpload(), 10);
      if (isNaN(userId)) {
        this.error.set('ID do usuário inválido.');
        this.isLoading.set(false);
        return;
      }

      await this.dataService.uploadAvatar(userId, this.selectedFile()!);
      this.modalService.openSuccess({
        title: 'Avatar enviado com sucesso!',
        onConfirm: async () => {
          // Check if the uploaded avatar is for the current user
          const currentUser = this.authService.currentUser();
          if (currentUser && currentUser.id === userId) {
            await this.authService.refreshCurrentUser();
          }
          await this.loadUsers(); // Refresh the user list to show the new avatar
          
          // Clear form
          const fileInput = document.getElementById('file') as HTMLInputElement;
          if(fileInput) fileInput.value = '';
          this.selectedFile.set(null);
          this.userIdToUpload.set('');
        }
      });
    } catch (err: any) {
      this.error.set(err?.error?.message || 'Falha no upload do avatar.');
    } finally {
      this.isLoading.set(false);
    }
  }
}
