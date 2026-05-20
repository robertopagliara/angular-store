import { AsyncPipe, CurrencyPipe } from '@angular/common';
import { Component, inject } from '@angular/core';
import { FormControl, ReactiveFormsModule } from '@angular/forms';
import {
  Observable,
  debounceTime,
  distinctUntilChanged,
  filter,
  switchMap,
} from 'rxjs';
import { Product } from '../models/product.model';
import { ProductService } from '../services/product.service';

/**
 * SearchBox - search reattiva con la ricetta canonica RxJS (LAB 8.1).
 *
 * Pipeline reattiva applicata a `searchControl.valueChanges`:
 *  - `debounceTime(300)`: aspetta 300ms di inattivita per non chiamare
 *    il backend ad ogni keystroke.
 *  - `distinctUntilChanged()`: ignora valori uguali al precedente
 *    (utente cancella e riscrive la stessa cosa = una sola chiamata).
 *  - `filter(...)`: scarta query troppo corte (< 2 caratteri) e null.
 *  - `switchMap(q => productService.search(q))`: lancia la chiamata HTTP
 *    e CANCELLA la precedente se ne arriva una nuova (evita race
 *    condition tipiche delle search).
 *
 * Risultato: UX fluida, niente chiamate sprecate, niente risultati
 * "vecchi" che sovrascrivono i nuovi.
 */
@Component({
  selector: 'app-search-box',
  imports: [ReactiveFormsModule, AsyncPipe, CurrencyPipe],
  templateUrl: './search-box.html',
  styleUrl: './search-box.css',
})
export class SearchBox {
  private readonly productService = inject(ProductService);

  /**
   * FormControl per il campo di ricerca.
   * `nonNullable: true` toglie il `null` dal tipo, evitando casi
   * di `string | null` ovunque.
   */
  protected readonly searchControl = new FormControl('', { nonNullable: true });

  /**
   * Stream dei risultati della ricerca.
   *
   * Il pipe parte dai cambi di valore del FormControl; il template
   * consuma il risultato con `async`.
   */
  protected readonly results$: Observable<Product[]> =
    this.searchControl.valueChanges.pipe(
      // 1. aspetta una pausa di 300ms dopo l'ultimo keystroke
      debounceTime(300),
      // 2. evita di rifare la chiamata se il valore non e cambiato
      distinctUntilChanged(),
      // 3. richiedi almeno 2 caratteri
      filter((q): q is string => !!q && q.trim().length >= 2),
      // 4. cancella la chiamata precedente e fai partire la nuova
      switchMap((q) => this.productService.search(q.trim())),
    );
}
