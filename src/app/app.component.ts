import { Component } from '@angular/core';
import { RouterOutlet, RouterModule } from '@angular/router';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [RouterOutlet, RouterModule, CommonModule],
  template: `
    <div class="app-container">
      <header class="app-header">
        <h1>Gestion des Produits</h1>
        <nav class="nav-menu">
          <a routerLink="/products" routerLinkActive="active">Liste des Produits</a>
          <a routerLink="/products/add" routerLinkActive="active">Ajouter un Produit</a>
        </nav>
      </header>
      <main class="app-main">
        <router-outlet></router-outlet>
      </main>
    </div>
  `,
  styles: [`
    .app-container {
      min-height: 100vh;
      display: flex;
      flex-direction: column;
    }
    .app-header {
      background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
      color: white;
      padding: 1.5rem 2rem;
      box-shadow: 0 2px 10px rgba(0,0,0,0.1);
    }
    .app-header h1 {
      margin: 0 0 1rem 0;
      font-size: 2rem;
      font-weight: 600;
    }
    .nav-menu {
      display: flex;
      gap: 1.5rem;
    }
    .nav-menu a {
      color: white;
      text-decoration: none;
      padding: 0.5rem 1rem;
      border-radius: 6px;
      transition: background-color 0.3s;
    }
    .nav-menu a:hover,
    .nav-menu a.active {
      background-color: rgba(255,255,255,0.2);
    }
    .app-main {
      flex: 1;
      padding: 2rem;
      background-color: #f5f7fa;
    }
  `]
})
export class AppComponent {
  title = 'Product CRUD Application';
}
