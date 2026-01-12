import { Routes } from '@angular/router';
import { authGuard } from './guards/auth.guard';
import { LoginComponent } from './components/login/login.component';
import { CrudComponent } from './components/crud/crud.component';
import { CrudFormComponent } from './components/crud-form/crud-form.component';
import { NotFoundComponent } from './components/not-found/not-found.component';
import { RegisterComponent } from './components/register/register.component';
import { ProfileComponent } from './components/profile/profile.component';
import { UploadComponent } from './components/upload/upload.component';

export const APP_ROUTES: Routes = [
  { path: 'login', component: LoginComponent },
  { path: 'register', component: RegisterComponent },
  { path: '', redirectTo: 'users', pathMatch: 'full' },
  {
    path: 'users',
    component: CrudComponent,
    canActivate: [authGuard],
    data: { title: 'Users', entity: 'users' }
  },
  {
    path: 'users/novo',
    redirectTo: 'register', // Redirect to the new register page
  },
  {
    path: 'users/editar/:id',
    component: CrudFormComponent,
    canActivate: [authGuard],
    data: { title: 'Editar Usuário', entity: 'users' }
  },
  {
    path: 'tasks',
    component: CrudComponent,
    canActivate: [authGuard],
    data: { title: 'Tasks', entity: 'tasks' }
  },
    {
    path: 'tasks/novo',
    component: CrudFormComponent,
    canActivate: [authGuard],
    data: { title: 'Criar Nova Tarefa', entity: 'tasks' }
  },
  {
    path: 'tasks/editar/:id',
    component: CrudFormComponent,
    canActivate: [authGuard],
    data: { title: 'Editar Tarefa', entity: 'tasks' }
  },
  {
    path: 'profile',
    component: ProfileComponent,
    canActivate: [authGuard],
  },
  {
    path: 'upload',
    component: UploadComponent,
    canActivate: [authGuard],
  },
  { path: '**', component: NotFoundComponent }
];
