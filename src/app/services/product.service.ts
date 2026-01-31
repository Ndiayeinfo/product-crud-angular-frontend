import { Injectable } from '@angular/core';
import { HttpClient, HttpErrorResponse } from '@angular/common/http';
import { Observable, throwError } from 'rxjs';
import { catchError, map } from 'rxjs/operators';
import { Product } from '../models/product.model';

@Injectable({
  providedIn: 'root'
})
export class ProductService {
  // Changez cette URL si votre API tourne sur un autre port
  private apiUrl = 'https://localhost:7250/api/Product';

  constructor(private http: HttpClient) { }

  private handleError(error: HttpErrorResponse) {
    let errorMessage = 'Une erreur est survenue';
    
    if (error.status === 0) {
      // Erreur de connexion (API non démarrée)
      errorMessage = 'Impossible de se connecter à l\'API. Vérifiez que l\'API ASP.NET Core est démarrée sur https://localhost:7250';
    } else if (error.status === 404) {
      errorMessage = 'Endpoint non trouvé. Vérifiez l\'URL de l\'API.';
    } else if (error.status === 500) {
      errorMessage = 'Erreur serveur. Vérifiez les logs de l\'API.';
    } else if (error.error instanceof ErrorEvent) {
      // Erreur côté client
      errorMessage = `Erreur: ${error.error.message}`;
    } else {
      // Erreur côté serveur
      errorMessage = `Erreur ${error.status}: ${error.message}`;
    }
    
    console.error('Erreur API:', errorMessage, error);
    return throwError(() => new Error(errorMessage));
  }

  getAllProducts(): Observable<Product[]> {
    return this.http.get<Product[]>(`${this.apiUrl}/getAllProduct`)
      .pipe(catchError(this.handleError));
  }

  addProduct(product: Product): Observable<any> {
    return this.http.post(`${this.apiUrl}/AddProduct`, product, {
      responseType: 'text'
    }).pipe(
      map(response => {
        // L'API retourne une chaîne "Product added successfully"
        // On considère que l'opération a réussi si on reçoit une réponse
        return { success: true, message: response };
      }),
      catchError(this.handleError)
    );
  }

  updateProduct(id: number, product: Product): Observable<any> {
    return this.http.put(`${this.apiUrl}/UpdateProduct/${id}`, product, {
      responseType: 'text'
    }).pipe(
      map(response => {
        // L'API retourne probablement une chaîne de succès
        // On considère que l'opération a réussi si on reçoit une réponse
        return { success: true, message: response };
      }),
      catchError(this.handleError)
    );
  }

  deleteProduct(id: number): Observable<any> {
    return this.http.delete(`${this.apiUrl}/DeleteProduct/${id}`, {
      responseType: 'text'
    }).pipe(
      map(response => {
        // L'API retourne une chaîne "Product deleted successfully"
        // On considère que l'opération a réussi si on reçoit une réponse
        return { success: true, message: response };
      }),
      catchError(this.handleError)
    );
  }
}
