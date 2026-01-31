import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule } from '@angular/router';
import { ProductService } from '../../services/product.service';
import { Product } from '../../models/product.model';

@Component({
  selector: 'app-product-list',
  standalone: true,
  imports: [CommonModule, RouterModule],
  template: `
    <div class="product-list-container">
      <div class="header-actions">
        <h2>Liste des Produits</h2>
        <a routerLink="/products/add" class="btn btn-primary">
          <span>+</span> Ajouter un Produit
        </a>
      </div>

      <div *ngIf="loading" class="loading">
        <div class="spinner"></div>
        <p>Chargement des produits...</p>
      </div>

      <div *ngIf="error" class="error-message">
        <p>❌ {{ error }}</p>
      </div>

      <div *ngIf="!loading && !error && products.length === 0" class="empty-state">
        <p>Aucun produit trouvé. Commencez par ajouter un produit.</p>
      </div>

      <div *ngIf="!loading && !error && products.length > 0" class="products-grid">
        <div *ngFor="let product of products" class="product-card">
          <div class="product-header">
            <h3>{{ product.productName }}</h3>
            <span class="badge" [class.expired]="product.isExpire">
              {{ product.isExpire ? 'Périssable' : 'Durable' }}
            </span>
          </div>
          
          <div class="product-body">
            <p class="product-category">{{ product.productCategory }}</p>
            <p class="product-description">{{ product.productDescription }}</p>
            <div class="product-details">
              <div class="detail-item">
                <span class="label">Prix:</span>
                <span class="value price">{{ product.productPrice | number:'1.2-2' }} €</span>
              </div>
              <div class="detail-item">
                <span class="label">Date:</span>
                <span class="value">{{ product.dateTime | date:'dd/MM/yyyy HH:mm' }}</span>
              </div>
            </div>
          </div>

          <div class="product-actions">
            <button (click)="editProduct(product.productId)" class="btn btn-edit">
              ✏️ Modifier
            </button>
            <button (click)="deleteProduct(product.productId)" class="btn btn-delete">
              🗑️ Supprimer
            </button>
          </div>
        </div>
      </div>
    </div>
  `,
  styles: [`
    .product-list-container {
      max-width: 1400px;
      margin: 0 auto;
    }
    .header-actions {
      display: flex;
      justify-content: space-between;
      align-items: center;
      margin-bottom: 2rem;
    }
    .header-actions h2 {
      margin: 0;
      color: #2d3748;
      font-size: 2rem;
    }
    .btn {
      padding: 0.75rem 1.5rem;
      border: none;
      border-radius: 8px;
      font-size: 1rem;
      cursor: pointer;
      text-decoration: none;
      display: inline-flex;
      align-items: center;
      gap: 0.5rem;
      transition: all 0.3s;
      font-weight: 500;
    }
    .btn-primary {
      background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
      color: white;
    }
    .btn-primary:hover {
      transform: translateY(-2px);
      box-shadow: 0 4px 12px rgba(102, 126, 234, 0.4);
    }
    .loading {
      text-align: center;
      padding: 3rem;
    }
    .spinner {
      border: 4px solid #f3f3f3;
      border-top: 4px solid #667eea;
      border-radius: 50%;
      width: 50px;
      height: 50px;
      animation: spin 1s linear infinite;
      margin: 0 auto 1rem;
    }
    @keyframes spin {
      0% { transform: rotate(0deg); }
      100% { transform: rotate(360deg); }
    }
    .error-message {
      background-color: #fee;
      color: #c33;
      padding: 1.5rem;
      border-radius: 8px;
      margin-bottom: 1rem;
      border-left: 4px solid #e53e3e;
      box-shadow: 0 2px 8px rgba(229, 62, 62, 0.2);
    }
    .error-message p {
      margin: 0;
      font-weight: 500;
      line-height: 1.6;
    }
    .empty-state {
      text-align: center;
      padding: 3rem;
      color: #718096;
    }
    .products-grid {
      display: grid;
      grid-template-columns: repeat(auto-fill, minmax(350px, 1fr));
      gap: 1.5rem;
    }
    .product-card {
      background: white;
      border-radius: 12px;
      padding: 1.5rem;
      box-shadow: 0 2px 8px rgba(0,0,0,0.1);
      transition: transform 0.3s, box-shadow 0.3s;
    }
    .product-card:hover {
      transform: translateY(-4px);
      box-shadow: 0 4px 16px rgba(0,0,0,0.15);
    }
    .product-header {
      display: flex;
      justify-content: space-between;
      align-items: start;
      margin-bottom: 1rem;
    }
    .product-header h3 {
      margin: 0;
      color: #2d3748;
      font-size: 1.5rem;
      flex: 1;
    }
    .badge {
      padding: 0.25rem 0.75rem;
      border-radius: 20px;
      font-size: 0.75rem;
      font-weight: 600;
      background-color: #c6f6d5;
      color: #22543d;
    }
    .badge.expired {
      background-color: #fed7d7;
      color: #742a2a;
    }
    .product-body {
      margin-bottom: 1.5rem;
    }
    .product-category {
      color: #667eea;
      font-weight: 600;
      margin: 0 0 0.5rem 0;
      font-size: 0.9rem;
    }
    .product-description {
      color: #4a5568;
      margin: 0 0 1rem 0;
      line-height: 1.6;
    }
    .product-details {
      display: flex;
      gap: 1.5rem;
      padding-top: 1rem;
      border-top: 1px solid #e2e8f0;
    }
    .detail-item {
      display: flex;
      flex-direction: column;
      gap: 0.25rem;
    }
    .detail-item .label {
      font-size: 0.75rem;
      color: #718096;
      text-transform: uppercase;
      font-weight: 600;
    }
    .detail-item .value {
      font-size: 1rem;
      color: #2d3748;
      font-weight: 600;
    }
    .detail-item .price {
      color: #667eea;
      font-size: 1.25rem;
    }
    .product-actions {
      display: flex;
      gap: 0.75rem;
    }
    .btn-edit {
      flex: 1;
      background-color: #4299e1;
      color: white;
    }
    .btn-edit:hover {
      background-color: #3182ce;
    }
    .btn-delete {
      flex: 1;
      background-color: #f56565;
      color: white;
    }
    .btn-delete:hover {
      background-color: #e53e3e;
    }
  `]
})
export class ProductListComponent implements OnInit {
  products: Product[] = [];
  loading = false;
  error: string | null = null;

  constructor(private productService: ProductService) {}

  ngOnInit(): void {
    this.loadProducts();
  }

  loadProducts(): void {
    this.loading = true;
    this.error = null;
    
    this.productService.getAllProducts().subscribe({
      next: (data) => {
        this.products = data;
        this.loading = false;
      },
      error: (err) => {
        if (err.message && err.message.includes('Impossible de se connecter')) {
          this.error = err.message;
        } else if (err.status === 0) {
          this.error = '❌ Impossible de se connecter à l\'API. Assurez-vous que l\'API ASP.NET Core est démarrée sur https://localhost:7250';
        } else {
          this.error = 'Erreur lors du chargement des produits. Vérifiez que l\'API est démarrée et que CORS est configuré.';
        }
        this.loading = false;
        console.error('Error loading products:', err);
      }
    });
  }

  deleteProduct(id: number): void {
    if (confirm('Êtes-vous sûr de vouloir supprimer ce produit ?')) {
      this.productService.deleteProduct(id).subscribe({
        next: (response) => {
          // Suppression réussie, rafraîchir la liste
          this.loadProducts();
        },
        error: (err) => {
          // Même en cas d'erreur de parsing, si le statut est 200, 
          // le produit a probablement été supprimé côté serveur
          if (err.status === 200 || (err.message && err.message.includes('200'))) {
            // Le produit a été supprimé, rafraîchir quand même
            this.loadProducts();
          } else {
            alert('Erreur lors de la suppression du produit. Vérifiez que l\'API est démarrée.');
            console.error('Error deleting product:', err);
          }
        }
      });
    }
  }

  editProduct(id: number): void {
    window.location.href = `/products/edit/${id}`;
  }
}
