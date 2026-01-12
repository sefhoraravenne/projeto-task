
import { Injectable, signal } from '@angular/core';

export interface ModalState {
  isOpen: boolean;
  title: string;
  message: string;
  type: 'confirm' | 'success' | 'view';
  confirmText?: string;
  cancelText?: string;
  onConfirm?: () => void;
  onCancel?: () => void;
  viewData?: { [key: string]: any };
}

const initialState: ModalState = {
  isOpen: false,
  title: '',
  message: '',
  type: 'confirm',
};

@Injectable({ providedIn: 'root' })
export class ModalService {
  state = signal<ModalState>(initialState);

  openConfirm(config: { title: string, message: string, onConfirm: () => void }) {
    this.state.set({
      isOpen: true,
      title: config.title,
      message: config.message,
      type: 'confirm',
      confirmText: 'Sim',
      cancelText: 'Não',
      onConfirm: () => {
        config.onConfirm();
        this.close();
      },
      onCancel: () => this.close(),
    });
  }

  openSuccess(config: { title: string, onConfirm?: () => void }) {
    this.state.set({
      isOpen: true,
      title: config.title,
      message: '',
      type: 'success',
      confirmText: 'OK',
      onConfirm: () => {
        if(config.onConfirm) config.onConfirm();
        this.close();
      }
    });
  }

  openView(config: { title: string, data: { [key: string]: any } }) {
    this.state.set({
        isOpen: true,
        title: config.title,
        message: '',
        type: 'view',
        viewData: config.data,
        confirmText: 'Fechar',
        onConfirm: () => this.close(),
    });
  }

  close() {
    this.state.update(s => ({ ...s, isOpen: false, viewData: undefined }));
  }
}
