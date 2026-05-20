import { HttpClient } from '@angular/common/http';
import { Injectable, inject } from '@angular/core';
import { Observable } from 'rxjs';
import { Product } from '../models/product.model';

/**
 * ProductService - service di accesso al catalogo prodotti (LAB 7.2).
 *
 * Da LAB 7.2 i dati arrivano da json-server invece che da un array
 * hardcoded. Il service espone Observable (non array sincroni) perche
 * HTTP e asincrono: il chiamante si sottoscrive (o usa `async` pipe).
 *
 * Per i componenti che usano il service, il refactoring e MINIMO:
 *  - cambiano i tipi di ritorno da `T` a `Observable<T>`
 *  - il consumo passa da assegnazione diretta a `subscribe`/`async pipe`
 *
 * Importante: questo file scompare in compilazione lato server.
 * `provideHttpClient(withFetch())` deve essere registrato a livello di
 * app.config.ts per rendere `HttpClient` iniettabile.
 */
@Injectable({
  providedIn: 'root',
})
export class ProductService {
  /**
   * Client HTTP iniettato con la funzione `inject()`. In M7.3 lo useremo
   * anche per POST/PUT/DELETE.
   */
  private readonly http = inject(HttpClient);

  /**
   * Base URL dell'endpoint REST esposto da json-server.
   * In produzione vivrebbe in `environment.ts`, qui hardcoded per semplicita.
   */
  private readonly baseUrl = 'http://localhost:3000/products';

  /**
   * Ritorna la lista completa dei prodotti.
   *
   * Il generic `<Product[]>` dice ad Angular: "la risposta JSON e un
   * array di Product". TypeScript controllera il consumo a valle.
   *
   * @returns Observable che emette UNA volta l'array di Product e completa.
   */
  getAll(): Observable<Product[]> {
    return this.http.get<Product[]>(this.baseUrl);
  }

  /**
   * Ritorna il singolo prodotto con l'id dato.
   *
   * Esempio URL chiamata: GET http://localhost:3000/products/3
   *
   * @param id - Id numerico del prodotto.
   * @returns Observable che emette UNA volta il Product e completa.
   *          Errore HTTP 404 se l'id non esiste.
   */
  getById(id: number): Observable<Product> {
    return this.http.get<Product>(`${this.baseUrl}/${id}`);
  }
}
