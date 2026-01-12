import { Component, ChangeDetectionStrategy, inject, signal, OnInit, effect } from '@angular/core';
import { ActivatedRoute, Router } from '@angular/router';
import { DataService } from '../../services/data.service';
import { ModalService } from '../../services/modal.service';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-crud',
  templateUrl: './crud.component.html',
  changeDetection: ChangeDetectionStrategy.OnPush,
  standalone: true,
  imports: [CommonModule]
})
export class CrudComponent implements OnInit {
  route = inject(ActivatedRoute);
  router = inject(Router);
  dataService = inject(DataService);
  modalService = inject(ModalService);

  title = signal('');
  entity = signal('');
  items = signal<any[]>([]);
  columns = signal<string[]>([]);
  isLoading = signal(true);

  constructor() {
    effect(() => {
      const entity = this.entity();
      if (entity) {
        this.loadData();
      }
    });
  }

  ngOnInit() {
    this.route.data.subscribe(data => {
      this.title.set(data['title']);
      this.entity.set(data['entity']);
    });
  }

  async loadData() {
    this.isLoading.set(true);
    try {
      const data = await this.dataService.getData(this.entity());
      this.items.set(data);
      if (data && data.length > 0) {
          const cols = Object.keys(data[0]);
          this.columns.set(cols);
      } else {
          this.columns.set([]);
      }
    } catch (error) {
      console.error('Failed to load data', error);
      this.items.set([]); // Clear data on error
    } finally {
      this.isLoading.set(false);
    }
  }

  formatHeader(key: string): string {
    if (!key) return '';
    // Converts camelCase or snake_case to a more readable title
    const result = key.replace(/_/g, ' ').replace(/([A-Z])/g, ' $1');
    return (result.charAt(0).toUpperCase() + result.slice(1)).trim();
  }
  
  viewItem(item: any) {
    this.modalService.openView({
      title: `Detalhes de ${this.entity().slice(0, -1)}`,
      data: item
    });
  }

  addItem() {
    if (this.entity() === 'users') {
      this.router.navigate(['/register']);
    } else {
      this.router.navigate([`/${this.entity()}/novo`]);
    }
  }

  editItem(id: number) {
    this.router.navigate([`/${this.entity()}/editar`, id]);
  }

  confirmDelete(id: number) {
    this.modalService.openConfirm({
      title: 'Deseja mesmo excluir este item?',
      message: `Esta ação não poderá ser revertida.`,
      onConfirm: () => this.deleteItem(id),
    });
  }

  async deleteItem(id: number) {
    try {
      await this.dataService.deleteItem(this.entity(), id);
      await this.loadData(); // Reload data after deletion
    } catch (error) {
      console.error('Failed to delete item', error);
      // Optionally show an error to the user
    }
  }
}
