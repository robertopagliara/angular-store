import { Component, input, output } from '@angular/core';
import { Product } from '../models/product.model';

/**
 * ProductCard - card di un prodotto (versione LAB 3.1).
 *
 * Componente PRESENTATIONAL ("dumb"): non sa da dove vengono i dati
 * ne cosa fa il padre con gli eventi che emette. La sua unica
 * responsabilita e visualizzare un `Product` e segnalare le interazioni
 * dell'utente al componente padre.
 *
 * Pattern signal-based Angular moderno:
 *  - `input.required<Product>()` per ricevere il prodotto dal padre.
 *    Il `.required` rende l'input obbligatorio: TypeScript blocca il
 *    padre se omette il binding `[product]`.
 *  - `output<Product>()` per emettere eventi al padre. Quando l'utente
 *    clicca "Aggiungi al carrello" emettiamo l'intero Product.
 *
 * I valori si LEGGONO chiamandoli come funzione: `product()` ritorna
 * il `Product`, `product().name` la sua proprieta name.
 */
@Component({
  selector: 'app-product-card',
  imports: [],
  templateUrl: './product-card.html',
  styleUrl: './product-card.css',
})
export class ProductCard {
  /**
   * Input obbligatorio: il prodotto da renderizzare.
   * Nel padre si passa con property binding `[product]="myProduct"`.
   */
  readonly product = input.required<Product>();

  /**
   * Output emesso al click sul bottone "Aggiungi al carrello".
   * Il payload e il prodotto corrente: il padre puo aggiungerlo
   * direttamente al suo stato (carrello, log, analytics).
   */
  readonly addToCart = output<Product>();

  /**
   * Handler del click del bottone.
   * Notare `this.product()` con le parentesi: stiamo LEGGENDO il valore
   * corrente dell'input signal-based.
   */
  protected onAdd(): void {
    this.addToCart.emit(this.product());
  }
}
