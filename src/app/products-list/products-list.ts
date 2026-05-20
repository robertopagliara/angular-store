import { Component } from '@angular/core';
import { Product } from '../models/product.model';
import { ProductCard } from '../product-card/product-card';

/**
 * ProductsList - componente CONTAINER per la lista prodotti (LAB 3.2).
 *
 * Pattern container vs presentational:
 *  - CONTAINER (questo componente): conosce la fonte dei dati, gestisce
 *    lo stato locale, decide cosa fare degli eventi che riceve dai figli.
 *  - PRESENTATIONAL (ProductCard): non sa nulla del contesto; riceve
 *    dati via input, emette eventi via output.
 *
 * In LAB 3.2 il container ha ancora dati hardcoded; in M7 sostituiremo
 * l'array con una chiamata a `ProductService.getAll()` via HttpClient.
 */
@Component({
  selector: 'app-products-list',
  imports: [ProductCard],
  templateUrl: './products-list.html',
  styleUrl: './products-list.css',
})
export class ProductsList {
  /**
   * Catalogo prodotti. In LAB 3.2 e hardcoded nel container.
   * Da M7 arrivera asincrono da un service via HttpClient.
   */
  protected products: Product[] = [
    {
      id: 1,
      name: 'MacBook Pro 14"',
      price: 2499,
      inStock: true,
      description:
        'Portatile professionale con chip Apple Silicon, display Liquid Retina XDR e batteria fino a 18 ore.',
    },
    {
      id: 2,
      name: 'iPhone 15 Pro',
      price: 1239,
      inStock: true,
      description:
        'Smartphone top di gamma con chip A17 Pro, fotocamera 48MP e telaio in titanio.',
    },
    {
      id: 3,
      name: 'AirPods Pro',
      price: 279,
      inStock: false,
      description:
        'Auricolari wireless con cancellazione attiva del rumore e audio spaziale personalizzato.',
    },
    {
      id: 4,
      name: 'iPad Air',
      price: 779,
      inStock: true,
      description:
        'Tablet con chip M2, display Liquid Retina e supporto per Apple Pencil di seconda generazione.',
    },
    {
      id: 5,
      name: 'Apple Watch Ultra',
      price: 909,
      inStock: false,
      description:
        'Smartwatch sportivo con cassa in titanio, certificazione di robustezza e GPS preciso.',
    },
  ];

  /**
   * Numero di prodotti in catalogo (derived).
   */
  protected get productCount(): number {
    return this.products.length;
  }

  /**
   * Handler dell'evento `addToCart` emesso da ogni ProductCard figlia.
   *
   * Per ora: log in console. In M8 (Signals) collegheremo a un
   * `CartService` che aggiungera il prodotto al carrello globale.
   *
   * @param product - Il prodotto che l'utente ha richiesto di aggiungere.
   */
  protected addToCart(product: Product): void {
    console.log('[ProductsList] Aggiungi al carrello:', product);
  }

  /**
   * Svuota la lista (per dimostrare il blocco `@empty` del template).
   */
  protected clearProducts(): void {
    this.products = [];
  }
}
