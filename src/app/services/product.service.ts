import { HttpClient, HttpErrorResponse } from '@angular/common/http';
import { Injectable, inject } from '@angular/core';
import { Observable, catchError, of } from 'rxjs';
import { Product } from '../models/product.model';

/**
 * ProductService - CRUD completo del catalogo prodotti (LAB 7.3).
 *
 * Tutti i metodi sono basati su HttpClient e ritornano Observable.
 * Convenzioni REST utilizzate dal backend json-server:
 *  - GET    /products          -> lista
 *  - GET    /products/:id      -> dettaglio
 *  - POST   /products          -> crea (id assegnato automaticamente)
 *  - PUT    /products/:id      -> sostituisce (richiede l'intero oggetto)
 *  - DELETE /products/:id      -> rimuove
 *
 * Gestione errori:
 *  - `getAll()` aggiunge `catchError` con fallback `of([])`: se il
 *    backend e spento, l'app mostra "Nessun prodotto" invece di rompersi.
 *  - I metodi di scrittura propagano l'errore al chiamante: il componente
 *    decide cosa farne (toast, retry, log).
 */
@Injectable({
  providedIn: 'root',
})
export class ProductService {
  private readonly http = inject(HttpClient);
  private readonly baseUrl = '/api/products';

  /**
   * Lista completa dei prodotti con fallback a lista vuota in caso
   * di errore di rete o di backend offline.
   *
   * @returns Observable che emette Product[] (vuoto se errore).
   */
  getAll(): Observable<Product[]> {
    return this.http.get<Product[]>(this.baseUrl).pipe(
      catchError((err: HttpErrorResponse) => {
        console.error('[ProductService] getAll fallita:', err.message);
        return of([] as Product[]);
      }),
    );
  }

  /**
   * Dettaglio di un singolo prodotto.
   *
   * @param id - Id numerico.
   * @returns Observable<Product>. Errore 404 se l'id non esiste.
   */
  getById(id: number): Observable<Product> {
    return this.http.get<Product>(`${this.baseUrl}/${id}`);
  }

  /**
   * Crea un nuovo prodotto. L'id viene assegnato dal backend, quindi
   * accettiamo `Omit<Product, 'id'>` come parametro.
   *
   * @param product - Dati del nuovo prodotto senza id.
   * @returns Observable<Product> con la risorsa creata (incluso `id`).
   */
  create(product: Omit<Product, 'id'>): Observable<Product> {
    return this.http.post<Product>(this.baseUrl, product);
  }

  /**
   * Sostituisce completamente un prodotto esistente.
   * Per aggiornamenti PARZIALI usate `patch()` (qui non implementato).
   *
   * @param product - Prodotto completo, deve avere l'`id` valorizzato.
   * @returns Observable<Product> con la risorsa aggiornata.
   */
  update(product: Product): Observable<Product> {
    return this.http.put<Product>(
      `${this.baseUrl}/${product.id}`,
      product,
    );
  }

  /**
   * Rimuove un prodotto. Il backend tipicamente risponde con 200 o 204
   * e payload vuoto: tipiamo la risposta come `void`.
   *
   * @param id - Id del prodotto da eliminare.
   * @returns Observable<void> che completa al successo della DELETE.
   */
  delete(id: number): Observable<void> {
    return this.http.delete<void>(`${this.baseUrl}/${id}`);
  }

  /**
   * Ricerca prodotti per stringa contenuta nel campo `name`.
   *
   * Usa il filtro `name_like` di json-server (matching parziale,
   * case-insensitive) passato come QUERY STRING. Per costruire i
   * parametri usiamo l'oggetto `params` di HttpClient: Angular si
   * occupa di escape/encoding e di concatenare alla URL.
   *
   * URL risultante: GET /products?name_like=<query>
   *
   * @param query - Stringa di ricerca (case-insensitive).
   * @returns Observable<Product[]> dei prodotti che matchano.
   */
  search(query: string): Observable<Product[]> {
    return this.http
      .get<Product[]>(this.baseUrl, {
        params: { name_like: query },
      })
      .pipe(
        catchError((err: HttpErrorResponse) => {
          console.error('[ProductService] search fallita:', err.message);
          return of([] as Product[]);
        }),
      );
  }

  /**
   * Filtra i prodotti per nome (case-insensitive, ricerca parziale).
   *
   * @param query - La stringa da cercare nel nome del prodotto.
   * @returns Lista di Product il cui nome contiene la query.
   */
  search(query: string): Product[] {
    const q = query.trim().toLowerCase();
    if (!q) return [...this.products];
    return this.products.filter((p) => p.name.toLowerCase().includes(q));
  }
}
