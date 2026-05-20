import { Component, OnInit, inject, signal } from '@angular/core';
import { Product } from '../../../models/product.model';
import { ProductCard } from '../../../product-card/product-card';
import { CartService } from '../../../services/cart.service';
import { ProductService } from '../../../services/product.service';

/**
 * ProductsList - container per la lista prodotti (LAB 7.3).
 *
 * Refactor per supportare CRUD:
 *  - lo stato della lista vive in un `signal<Product[]>` locale
 *  - `loadAll()` ricarica i dati e aggiorna il signal
 *  - `addRandomProduct()` chiama POST e poi `loadAll()`
 *  - `onDeleted(id)` chiama DELETE e poi `loadAll()`
 *
 * Vantaggio del signal sull'Observable + async pipe:
 *  - permette il "reload" senza dover gestire un nuovo Observable
 *  - integra naturalmente con `computed` per stato derivato (count, ecc.)
 */
@Component({
  selector: 'app-products-list',
  imports: [ProductCard],
  templateUrl: './products-list.html',
  styleUrl: './products-list.css',
})
export class ProductsList implements OnInit {
  private readonly productService = inject(ProductService);
  private readonly cartService = inject(CartService);

  /**
   * Signal interno con la lista corrente.
   * NB: lo dichiariamo `protected readonly` (per il template) ma e
   * comunque mutabile via `.set()` / `.update()`.
   */
  protected readonly products = signal<Product[]>([]);

  /** Flag di loading per mostrare un messaggio mentre la GET e in volo. */
  protected readonly loading = signal(false);

  ngOnInit(): void {
    this.loadAll();
  }

  /**
   * Ricarica la lista dal backend e aggiorna il signal.
   *
   * `getAll()` ha gia `catchError` con fallback `of([])`: anche se
   * json-server e spento, il signal verra settato a [] e l'app
   * mostrera il messaggio `@empty`.
   */
  private loadAll(): void {
    this.loading.set(true);
    this.productService.getAll().subscribe({
      next: (items) => {
        this.products.set(items);
        this.loading.set(false);
      },
      error: () => this.loading.set(false),
    });
  }

  /**
   * Aggiunge un prodotto mock di esempio per dimostrare la POST.
   * Usa il timestamp corrente per garantire un nome diverso ogni volta.
   */
  protected addRandomProduct(): void {
    const newProduct: Omit<Product, 'id'> = {
      name: `Prodotto demo ${Date.now() % 1000}`,
      price: Math.floor(Math.random() * 1500) + 100,
      inStock: Math.random() > 0.5,
      description: 'Prodotto creato dal LAB 7.3 (POST verso json-server).',
    };

    this.productService.create(newProduct).subscribe({
      next: (saved) => {
        console.log('[ProductsList] Creato:', saved);
        this.loadAll();
      },
      error: (err) =>
        console.error('[ProductsList] Errore POST:', err.message),
    });
  }

  /**
   * Handler dell'output `addToCart` emesso da ProductCard.
   * Da LAB 8.2 inoltra al `CartService`, che aggiorna lo stato globale.
   * Header e altri componenti che leggono `cartService.count()` si
   * aggiornano automaticamente (reattivita signal-based).
   */
  protected addToCart(product: Product): void {
    this.cartService.add(product);
    console.log('[ProductsList] Aggiunto al carrello:', product.name);
  }

  /**
   * Handler dell'output `deleted` emesso da ProductCard.
   *
   * @param id - Id del prodotto da eliminare.
   */
  protected onDeleted(id: number): void {
    this.productService.delete(id).subscribe({
      next: () => {
        console.log('[ProductsList] Eliminato id:', id);
        this.loadAll();
      },
      error: (err) =>
        console.error('[ProductsList] Errore DELETE:', err.message),
    });
  }
}
