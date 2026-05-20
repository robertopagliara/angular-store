import {
  CurrencyPipe,
  DatePipe,
  JsonPipe,
  SlicePipe,
  UpperCasePipe,
} from '@angular/common';
import { Component, input, output } from '@angular/core';
import { RouterLink } from '@angular/router';
import { Product } from '../models/product.model';
import { DiscountPipe } from '../pipes/discount-pipe';

/**
 * ProductCard - card di un prodotto (LAB 9.1).
 *
 * Da LAB 9.1 mostra un link "Vedi dettaglio" con `routerLink` dinamico
 * basato sull'id del prodotto. Sintassi array:
 *   [routerLink]="['/products', product().id]" -> /products/<id>
 *
 * RouterLink e importato esplicitamente nel decoratore (standalone).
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
    RouterLink,
  ],
  templateUrl: './product-card.html',
  styleUrl: './product-card.css',
})
export class ProductCard {
  readonly product = input.required<Product>();
  readonly addToCart = output<Product>();
  readonly deleted = output<number>();

  protected readonly lastUpdated = new Date();

  protected onAdd(): void {
    this.addToCart.emit(this.product());
  }

  protected onDelete(): void {
    this.deleted.emit(this.product().id);
  }
}
