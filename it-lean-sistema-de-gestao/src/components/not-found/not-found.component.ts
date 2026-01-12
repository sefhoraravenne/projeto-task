
import { Component, ChangeDetectionStrategy } from '@angular/core';
import { RouterModule } from '@angular/router';

@Component({
  selector: 'app-not-found',
  template: `
    <div class="min-h-screen flex items-center justify-center bg-gray-100">
      <div class="text-center">
        <h1 class="text-9xl font-bold text-red-600">404</h1>
        <p class="text-2xl md:text-3xl font-light text-gray-800 mt-4">Página não encontrada</p>
        <p class="text-gray-600 mt-2">A página que você está procurando não existe.</p>
        <a routerLink="/" class="mt-6 inline-block bg-red-600 text-white font-bold py-2 px-4 rounded-md hover:bg-red-700 transition-colors">
          Voltar para o Início
        </a>
      </div>
    </div>
  `,
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [RouterModule]
})
export class NotFoundComponent {}
