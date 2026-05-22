import { CurrencyPipe } from '@angular/common';
import { Component, inject } from '@angular/core';
import { RouterLink } from '@angular/router';

import { CartService } from '../../services/cart.service';

/**
 * Cart - pagina di visualizzazione del carrello.
 *
 * Componente di solo display (UI thin sopra al `CartService`):
 *  - itera `cartService.items()` per mostrare ogni prodotto aggiunto
 *  - mostra totale e numero articoli con i computed del service
 *  - permette di rimuovere singoli item (`remove(id)`) o svuotare
 *    l'intero carrello (`clear()`)
 *  - se il carrello e' vuoto, mostra un empty state con CTA al catalogo
 *
 * Lo stato vive nel service (signal-based, providedIn 'root'): qui
 * leggiamo soltanto. Niente fetch, niente subscribe, niente cleanup.
 */
@Component({
  selector: 'app-cart',
  imports: [CurrencyPipe, RouterLink],
  templateUrl: './cart.html',
  styleUrl: './cart.css',
})
export class Cart {
  /**
   * Service iniettato come `protected` per essere letto dal template.
   * `cartService.items()`, `count()`, `total()` sono signal/computed
   * readonly: il template reagisce in automatico ai cambi.
   */
  protected readonly cartService = inject(CartService);
}
