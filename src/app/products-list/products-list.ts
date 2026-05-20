import { Component, inject, OnInit } from '@angular/core';
import { Product } from '../models/product.model';
import { ProductCard } from '../product-card/product-card';
import { ProductService } from '../services/product.service';

/**
 * ProductsList - container per la lista prodotti.
 *
 * Da LAB 7.1 i dati NON sono piu hardcoded nel container: il container
 * inietta `ProductService` e in `ngOnInit` chiede al service la lista.
 * Cosi il container non sa "da dove" arrivano i prodotti: domani,
 * cambiando l'implementazione del service (HttpClient, websocket,
 * IndexedDB), il container non se ne accorgera.
 */
@Component({
  selector: 'app-products-list',
  imports: [ProductCard],
  templateUrl: './products-list.html',
  styleUrl: './products-list.css',
})
export class ProductsList implements OnInit {
  /**
   * Service iniettato con la funzione `inject()`.
   * Equivalente al costruttore classico `constructor(private ...)`,
   * piu compatto e usabile anche fuori dal costruttore.
   */
  private readonly productService = inject(ProductService);

  /** Catalogo corrente, popolato in `ngOnInit`. */
  protected products: Product[] = [];

  ngOnInit(): void {
    /**
     * Pattern canonico: il primo fetch dei dati va in `ngOnInit`.
     * In LAB 7.1 `getAll()` e sincrono; in 7.2 ritornera un Observable
     * e useremo `subscribe` o `async pipe`.
     */
    this.products = this.productService.getAll();
  }

  /** Numero di prodotti correntemente in catalogo (derived). */
  protected get productCount(): number {
    return this.products.length;
  }

  /**
   * Handler dell'evento `addToCart` emesso dalle ProductCard figlie.
   * In M8 lo sostituiremo chiamando `cartService.add(product)`.
   *
   * @param product - Prodotto cliccato.
   */
  protected addToCart(product: Product): void {
    console.log('[ProductsList] Aggiungi al carrello:', product);
  }

  /** Svuota la lista per dimostrare il blocco `@empty`. */
  protected clearProducts(): void {
    this.products = [];
  }
}
