import { Component, signal } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { Product } from './models/product.model';
import { ProductCard } from './product-card/product-card';

/**
 * Componente radice dell'applicazione AngularStore.
 *
 * Evoluzione attraverso i LAB:
 *  - LAB 1.1: proprieta semplici lette via interpolazione.
 *  - LAB 2.1: 3 istanze hardcoded di `<app-product-card />`.
 *  - LAB 2.2: control flow `@for`/`@if`/`@empty` con dati nel template.
 *  - LAB 3.1: ProductCard diventa PRESENTATIONAL e riceve i dati via
 *             `[product]="p"`, emette `(addToCart)` al padre.
 *
 * App fa ancora da CONTAINER minimo: tiene la lista in memoria e
 * gestisce l'evento `addToCart`. In LAB 3.2 estraeremo questo ruolo
 * in un `ProductsListComponent` dedicato.
 */
@Component({
  selector: 'app-root',
  imports: [RouterOutlet, ProductCard],
  templateUrl: './app.html',
  styleUrl: './app.css',
})
export class App {
  protected readonly title = signal('angularstore-solution');
  protected readonly storeName = 'AngularStore';
  protected readonly currency = 'EUR';

  /**
   * Catalogo prodotti corrente.
   *
   * Tipo `Product[]` importato dal modello centrale `models/product.model.ts`:
   * unico punto di verita sulla forma del dato. Cambia li, cambia ovunque.
   */
  protected products: Product[] = [
    { id: 1, name: 'MacBook Pro 14"', price: 2499, inStock: true },
    { id: 2, name: 'iPhone 15 Pro', price: 1239, inStock: true },
    { id: 3, name: 'AirPods Pro', price: 279, inStock: false },
    { id: 4, name: 'iPad Air', price: 779, inStock: true },
    { id: 5, name: 'Apple Watch Ultra', price: 909, inStock: false },
  ];

  protected get productCount(): number {
    return this.products.length;
  }

  protected clearProducts(): void {
    this.products = [];
  }

  /**
   * Handler dell'evento `addToCart` emesso dal figlio ProductCard.
   *
   * Riceve il `Product` cliccato. Per ora ci limitiamo a loggare:
   * in M8 collegheremo questo handler a un CartService signal-based
   * che mantiene il carrello globale dell'app.
   *
   * @param product - Il prodotto su cui l'utente ha cliccato "Aggiungi".
   */
  protected onAddToCart(product: Product): void {
    console.log('Aggiunto al carrello:', product);
  }
}
