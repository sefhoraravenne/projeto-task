import { Component, ChangeDetectionStrategy, OnInit, inject, signal } from '@angular/core';
import { ActivatedRoute, Router } from '@angular/router';
import { DataService } from '../../services/data.service';
import { ModalService } from '../../services/modal.service';
import { CommonModule } from '@angular/common';

// Define field types for clarity
interface FormField {
  name: string;
  label: string;
  type: 'text' | 'email' | 'password' | 'select' | 'boolean';
  required?: boolean;
  options?: { value: any; label: string }[];
  editOnly?: boolean; // e.g., for password change
  createOnly?: boolean; // e.g., for initial password
}

@Component({
  selector: 'app-crud-form',
  templateUrl: './crud-form.component.html',
  changeDetection: ChangeDetectionStrategy.OnPush,
  standalone: true,
  imports: [CommonModule]
})
export class CrudFormComponent implements OnInit {
  route = inject(ActivatedRoute);
  router = inject(Router);
  dataService = inject(DataService);
  modalService = inject(ModalService);

  // --- State Signals ---
  title = signal('');
  entity = signal('');
  isEditMode = signal(false);
  itemId = signal<number | null>(null);
  isLoading = signal(false);

  // --- Dynamic Form State ---
  formSchema = signal<FormField[]>([]);
  formData = signal<{ [key: string]: any }>({});

  // --- Form Schemas ---
  private schemas: { [key:string]: FormField[] } = {
    users: [
      { name: 'name', label: 'Nome Completo', type: 'text', required: true },
      { name: 'email', label: 'Email', type: 'email', required: true },
      { name: 'password', label: 'Nova Senha (Opcional)', type: 'password', editOnly: true },
    ],
    tasks: [
      { name: 'title', label: 'Título da Tarefa', type: 'text', required: true },
      { name: 'completed', label: 'Status', type: 'boolean', required: true, options: [
          { value: false, label: 'Pendente' },
          { value: true, label: 'Concluída' },
        ],
      },
    ]
  };

  ngOnInit() {
    this.title.set(this.route.snapshot.data['title']);
    const entity = this.route.snapshot.data['entity'];
    this.entity.set(entity);
    
    const idParam = this.route.snapshot.paramMap.get('id');
    this.isEditMode.set(!!idParam);

    // Set the schema based on the entity
    const currentSchema = this.schemas[entity] || [];
    this.formSchema.set(currentSchema);

    // Initialize form data
    const initialFormData: { [key: string]: any } = {};
    currentSchema.forEach(field => {
      // Default boolean to false for new items
      initialFormData[field.name] = field.type === 'boolean' ? false : '';
    });
    this.formData.set(initialFormData);

    if (this.isEditMode()) {
      this.itemId.set(parseInt(idParam!, 10));
      this.loadItemData();
    }
  }

  async loadItemData() {
    if (!this.itemId()) return;
    this.isLoading.set(true);
    try {
      const item = await this.dataService.getItem(this.entity(), this.itemId()!);
      if (item) {
        // Populate form with existing data
        this.formData.set(item);
      }
    } catch (error) {
      console.error('Failed to load item data', error);
      this.router.navigate([`/${this.entity()}`]);
    } finally {
      this.isLoading.set(false);
    }
  }

  updateField(fieldName: string, value: any) {
    // Convert boolean string back to boolean
    let processedValue = value;
    const field = this.formSchema().find(f => f.name === fieldName);
    if (field && field.type === 'boolean') {
      processedValue = value === 'true';
    }

    this.formData.update(currentData => ({
      ...currentData,
      [fieldName]: processedValue,
    }));
  }

  async saveItem() {
    this.isLoading.set(true);
    
    const currentData = this.formData();
    const schema = this.formSchema();
    const payload: { [key: string]: any } = {};

    // Build a clean payload based on the form schema to avoid sending extra fields
    schema.forEach(field => {
      if (currentData.hasOwnProperty(field.name)) {
        payload[field.name] = currentData[field.name];
      }
    });
    
    if (this.isEditMode()) {
      payload.id = this.itemId();
      // If password field is empty in edit mode, don't send it
      if (this.entity() === 'users' && (payload['password'] === '' || payload['password'] === null || payload['password'] === undefined)) {
        delete payload.password;
      }
    }

    try {
      if (this.isEditMode()) {
        await this.dataService.updateItem(this.entity(), payload);
      } else {
        await this.dataService.addItem(this.entity(), payload);
      }
      
      this.modalService.openSuccess({
        title: this.isEditMode() ? 'Item atualizado com sucesso!' : 'Item incluído com sucesso!',
        onConfirm: () => this.router.navigate([`/${this.entity()}`]),
      });

    } catch (error) {
      console.error('Failed to save item', error);
      // TODO: Show a proper error modal to the user
    } finally {
      this.isLoading.set(false);
    }
  }
}