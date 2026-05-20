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
 * ProductCard - card di un prodotto (LAB 5.1).
 *
 * Componente presentational signal-based con uso esteso delle
 * PIPE BUILT-IN di Angular per formattare i dati nel template:
 *  - `uppercase` per il nome
 *  - `currency:'EUR':'symbol':'1.2-2'` per il prezzo
 *  - `date:'dd/MM/yyyy HH:mm'` per la data di ultimo aggiornamento
 *  - `slice:0:80` per troncare la descrizione lunga
 *  - `json` per il debug visivo del prodotto (rimuovi in produzione)
 *
 * Le pipe in Angular standalone si importano nell'array `imports` del
 * decoratore, una per ciascuna pipe usata nel template.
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
   * Timestamp di ultimo refresh della card.
   * Valorizzato alla creazione del componente: usato per dimostrare
   * la `date` pipe con formato custom.
   */
  protected readonly lastUpdated = new Date();

  protected onAdd(): void {
    this.addToCart.emit(this.product());
  }
}
