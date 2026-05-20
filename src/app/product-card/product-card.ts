import {
  CurrencyPipe,
  DatePipe,
  JsonPipe,
  SlicePipe,
  UpperCasePipe,
} from '@angular/common';
import { Component, input, output } from '@angular/core';
import { Product } from '../models/product.model';
import { DiscountPipe } from '../pipes/discount-pipe';

/**
 * ProductCard - card di un prodotto (LAB 7.3).
 *
 * Aggiunge l'output `deleted` per segnalare al padre la richiesta di
 * eliminazione del prodotto corrente. La logica di delete reale resta
 * al container (ProductsList): la card non sa nulla di HTTP.
 *
 * Strategia di display sempre la stessa:
 *  - signal-based input.required<Product>()
 *  - lettura del valore con `product()`
 *  - pipe in cascata per la formattazione
 */
@Component({
  selector: 'app-product-card',
  imports: [
    CurrencyPipe,
    DatePipe,
    JsonPipe,
    SlicePipe,
    UpperCasePipe,
    DiscountPipe,
  ],
  templateUrl: './product-card.html',
  styleUrl: './product-card.css',
})
export class ProductCard {
  readonly product = input.required<Product>();
  readonly addToCart = output<Product>();

  /**
   * Output emesso quando l'utente clicca "Elimina" sulla card.
   * Payload: l'`id` numerico del prodotto da eliminare (basta quello
   * al container per chiamare `productService.delete(id)`).
   */
  readonly deleted = output<number>();

  protected readonly lastUpdated = new Date();

  protected onAdd(): void {
    this.addToCart.emit(this.product());
  }

  /**
   * Emette l'output `deleted` con l'id del prodotto corrente.
   */
  protected onDelete(): void {
    this.deleted.emit(this.product().id);
  }
}
