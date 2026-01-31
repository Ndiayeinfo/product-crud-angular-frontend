import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Router, RouterModule, ActivatedRoute } from '@angular/router';
import { ReactiveFormsModule, FormBuilder, FormGroup, Validators } from '@angular/forms';
import { ProductService } from '../../services/product.service';
import { Product } from '../../models/product.model';

@Component({
  selector: 'app-product-edit',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule, RouterModule],
  template: `
    <div class="form-container">
      <div class="form-header">
        <h2>Modifier le Produit</h2>
        <a routerLink="/products" class="btn-back">← Retour à la liste</a>
      </div>

      <div *ngIf="loading" class="loading">
        <div class="spinner"></div>
        <p>Chargement du produit...</p>
      </div>

      <div *ngIf="error && !loading" class="error-message global-error">
        ❌ {{ error }}
      </div>

      <form 
        *ngIf="!loading && productForm" 
        [formGroup]="productForm" 
        (ngSubmit)="onSubmit()" 
        class="product-form"
      >
        <div class="form-group">
          <label for="productName">Nom du Produit <span class="required">*</span></label>
          <input 
            type="text" 
            id="productName" 
            formControlName="productName"
            class="form-control"
            [class.error]="isFieldInvalid('productName')"
            placeholder="Ex: Laptop Dell XPS 15"
          />
          <div *ngIf="isFieldInvalid('productName')" class="error-message">
            Le nom du produit est requis
          </div>
        </div>

        <div class="form-row">
          <div class="form-group">
            <label for="productPrice">Prix <span class="required">*</span></label>
            <input 
              type="number" 
              id="productPrice" 
              formControlName="productPrice"
              class="form-control"
              [class.error]="isFieldInvalid('productPrice')"
              placeholder="0.00"
              step="0.01"
              min="0"
            />
            <div *ngIf="isFieldInvalid('productPrice')" class="error-message">
              Le prix est requis et doit être supérieur à 0
            </div>
          </div>

          <div class="form-group">
            <label for="productCategory">Catégorie <span class="required">*</span></label>
            <input 
              type="text" 
              id="productCategory" 
              formControlName="productCategory"
              class="form-control"
              [class.error]="isFieldInvalid('productCategory')"
              placeholder="Ex: Informatique"
            />
            <div *ngIf="isFieldInvalid('productCategory')" class="error-message">
              La catégorie est requise
            </div>
          </div>
        </div>

        <div class="form-group">
          <label for="productDescription">Description</label>
          <textarea 
            id="productDescription" 
            formControlName="productDescription"
            class="form-control"
            rows="4"
            placeholder="Description détaillée du produit..."
          ></textarea>
        </div>

        <div class="form-row">
          <div class="form-group">
            <label for="dateTime">Date et Heure</label>
            <input 
              type="datetime-local" 
              id="dateTime" 
              formControlName="dateTime"
              class="form-control"
            />
          </div>

          <div class="form-group">
            <label class="checkbox-label">
              <input 
                type="checkbox" 
                formControlName="isExpire"
                class="checkbox-input"
              />
              <span>Produit périssable</span>
            </label>
          </div>
        </div>

        <div class="form-actions">
          <button type="button" routerLink="/products" class="btn btn-cancel">
            Annuler
          </button>
          <button 
            type="submit" 
            class="btn btn-submit"
            [disabled]="productForm.invalid || submitting"
          >
            <span *ngIf="!submitting">💾 Enregistrer les Modifications</span>
            <span *ngIf="submitting">⏳ Enregistrement en cours...</span>
          </button>
        </div>

        <div *ngIf="submitError" class="error-message global-error">
          ❌ {{ submitError }}
        </div>
      </form>
    </div>
  `,
  styles: [`
    .form-container {
      max-width: 800px;
      margin: 0 auto;
      background: white;
      border-radius: 12px;
      padding: 2rem;
      box-shadow: 0 2px 8px rgba(0,0,0,0.1);
    }
    .form-header {
      display: flex;
      justify-content: space-between;
      align-items: center;
      margin-bottom: 2rem;
      padding-bottom: 1rem;
      border-bottom: 2px solid #e2e8f0;
    }
    .form-header h2 {
      margin: 0;
      color: #2d3748;
    }
    .btn-back {
      color: #667eea;
      text-decoration: none;
      font-weight: 500;
      transition: color 0.3s;
    }
    .btn-back:hover {
      color: #764ba2;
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
    .product-form {
      display: flex;
      flex-direction: column;
      gap: 1.5rem;
    }
    .form-row {
      display: grid;
      grid-template-columns: 1fr 1fr;
      gap: 1.5rem;
    }
    .form-group {
      display: flex;
      flex-direction: column;
      gap: 0.5rem;
    }
    .form-group label {
      font-weight: 600;
      color: #2d3748;
      font-size: 0.9rem;
    }
    .required {
      color: #e53e3e;
    }
    .form-control {
      padding: 0.75rem;
      border: 2px solid #e2e8f0;
      border-radius: 8px;
      font-size: 1rem;
      transition: border-color 0.3s;
    }
    .form-control:focus {
      outline: none;
      border-color: #667eea;
    }
    .form-control.error {
      border-color: #e53e3e;
    }
    textarea.form-control {
      resize: vertical;
      font-family: inherit;
    }
    .error-message {
      color: #e53e3e;
      font-size: 0.85rem;
      margin-top: 0.25rem;
    }
    .global-error {
      padding: 1rem;
      background-color: #fee;
      border-radius: 8px;
      margin-top: 1rem;
    }
    .checkbox-label {
      display: flex;
      align-items: center;
      gap: 0.5rem;
      cursor: pointer;
      padding: 0.75rem;
      border: 2px solid #e2e8f0;
      border-radius: 8px;
      margin-top: 1.5rem;
    }
    .checkbox-input {
      width: 20px;
      height: 20px;
      cursor: pointer;
    }
    .form-actions {
      display: flex;
      gap: 1rem;
      justify-content: flex-end;
      margin-top: 1rem;
    }
    .btn {
      padding: 0.75rem 2rem;
      border: none;
      border-radius: 8px;
      font-size: 1rem;
      cursor: pointer;
      font-weight: 500;
      transition: all 0.3s;
    }
    .btn:disabled {
      opacity: 0.6;
      cursor: not-allowed;
    }
    .btn-cancel {
      background-color: #e2e8f0;
      color: #4a5568;
    }
    .btn-cancel:hover:not(:disabled) {
      background-color: #cbd5e0;
    }
    .btn-submit {
      background: linear-gradient(135deg, #4299e1 0%, #3182ce 100%);
      color: white;
    }
    .btn-submit:hover:not(:disabled) {
      transform: translateY(-2px);
      box-shadow: 0 4px 12px rgba(66, 153, 225, 0.4);
    }
    @media (max-width: 768px) {
      .form-row {
        grid-template-columns: 1fr;
      }
    }
  `]
})
export class ProductEditComponent implements OnInit {
  productForm: FormGroup | null = null;
  productId: number = 0;
  loading = false;
  submitting = false;
  error: string | null = null;
  submitError: string | null = null;

  constructor(
    private fb: FormBuilder,
    private productService: ProductService,
    private router: Router,
    private route: ActivatedRoute
  ) {}

  ngOnInit(): void {
    this.route.params.subscribe(params => {
      this.productId = +params['id'];
      this.loadProduct();
    });
  }

  loadProduct(): void {
    this.loading = true;
    this.error = null;

    this.productService.getAllProducts().subscribe({
      next: (products) => {
        const product = products.find(p => p.productId === this.productId);
        if (product) {
          this.initForm(product);
        } else {
          this.error = 'Produit non trouvé';
        }
        this.loading = false;
      },
      error: (err) => {
        this.error = 'Erreur lors du chargement du produit. Vérifiez que l\'API est démarrée.';
        this.loading = false;
        console.error('Error loading product:', err);
      }
    });
  }

  initForm(product: Product): void {
    const date = new Date(product.dateTime);
    const dateTimeString = `${date.getFullYear()}-${String(date.getMonth() + 1).padStart(2, '0')}-${String(date.getDate()).padStart(2, '0')}T${String(date.getHours()).padStart(2, '0')}:${String(date.getMinutes()).padStart(2, '0')}`;

    this.productForm = this.fb.group({
      productName: [product.productName, [Validators.required]],
      productPrice: [product.productPrice, [Validators.required, Validators.min(0.01)]],
      productDescription: [product.productDescription || ''],
      productCategory: [product.productCategory, [Validators.required]],
      isExpire: [product.isExpire || false],
      dateTime: [dateTimeString]
    });
  }

  isFieldInvalid(fieldName: string): boolean {
    if (!this.productForm) return false;
    const field = this.productForm.get(fieldName);
    return !!(field && field.invalid && (field.dirty || field.touched));
  }

  onSubmit(): void {
    if (this.productForm && this.productForm.valid) {
      this.submitting = true;
      this.submitError = null;

      const formValue = this.productForm.value;
      const product: Product = {
        productId: 0,
        productName: formValue.productName,
        productPrice: formValue.productPrice,
        productDescription: formValue.productDescription || '',
        productCategory: formValue.productCategory,
        isExpire: formValue.isExpire || false,
        dateTime: formValue.dateTime ? new Date(formValue.dateTime).toISOString() : new Date().toISOString()
      };

      this.productService.updateProduct(this.productId, product).subscribe({
        next: () => {
          this.router.navigate(['/products']);
        },
        error: (err) => {
          this.submitError = 'Erreur lors de la modification du produit. Vérifiez que l\'API est démarrée.';
          this.submitting = false;
          console.error('Error updating product:', err);
        }
      });
    } else {
      this.productForm?.markAllAsTouched();
    }
  }
}
