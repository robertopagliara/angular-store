import { AsyncPipe } from '@angular/common';
import { Component, inject } from '@angular/core';
import { Observable } from 'rxjs';
import { Product } from '../models/product.model';
import { ProductCard } from '../product-card/product-card';
import { ProductService } from '../services/product.service';

/**
 * ProductsList - container per la lista prodotti (LAB 7.2).
 *
 * Da LAB 7.2 i dati arrivano via HTTP. Invece di un array sincrono il
 * container espone un Observable e lascia che sia il TEMPLATE a
 * gestire la sottoscrizione tramite la `async` pipe.
 *
 * Vantaggi rispetto al `subscribe` manuale in TS:
 *  - zero cleanup manuale (async pipe gestisce unsubscribe automaticamente)
 *  - codice piu dichiarativo: il template "vede" lo stato
 *  - integrazione naturale con il control flow `@if (... | async; as ...)`
 */
@Component({
  selector: 'app-products-list',
  imports: [ProductCard, AsyncPipe],
  templateUrl: './products-list.html',
  styleUrl: './products-list.css',
})
export class ProductsList {
  private readonly productService = inject(ProductService);

  /**
   * Stream dei prodotti. Convenzione: il suffisso `$` indica un
   * Observable. Il template si sottoscrive con `| async`.
   *
   * Non lo dichiariamo in ngOnInit ma direttamente nel field initializer:
   * Angular non chiama subito `getAll()` (Observable e lazy); la chiamata
   * HTTP parte quando il template fa il subscribe via async pipe.
   */
  protected readonly products$: Observable<Product[]> =
    this.productService.getAll();

  /**
   * Handler dell'evento `addToCart` emesso dalle ProductCard figlie.
   *
   * @param product - Prodotto cliccato.
   */
  protected addToCart(product: Product): void {
    console.log('[ProductsList] Aggiungi al carrello:', product);
  }
}
