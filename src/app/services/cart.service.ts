import { Injectable, computed, signal } from '@angular/core';
import { Product } from '../models/product.model';

/**
 * CartService - state management del carrello via SIGNAL (LAB 8.2).
 *
 * Pattern moderno Angular per la gestione di stato globale:
 *  - signal privato `_items` (sorgente di verita)
 *  - readonly `items` esposto come Signal<readonly Product[]> per impedire
 *    ai consumatori di chiamare `.set()` o `.update()` dall'esterno
 *  - `computed()` per stato derivato (count, total): si aggiornano da soli
 *    quando _items cambia, senza che lo sviluppatore debba pensarci
 *  - metodi pubblici `add`, `remove`, `clear` come UNICA via per mutare
 *
 * Rispetto ai vecchi BehaviorSubject:
 *  - niente subscribe manuali, niente cleanup
 *  - integra naturalmente con il template (`cartService.count()`)
 *  - tipizzazione end-to-end senza overhead
 */
@Injectable({
  providedIn: 'root',
})
export class CartService {
  /**
   * Signal interno (writable). Privato: nessuno fuori dal service puo
   * chiamare `.set` / `.update` direttamente.
   */
  private readonly _items = signal<Product[]>([]);

  /**
   * Versione READ-ONLY dell'array per i consumatori (componenti).
   * Espone il valore corrente ma blocca le mutazioni dirette: i
   * componenti possono solo LEGGERE (`items()`) o passare per i
   * metodi pubblici del service per modificare.
   */
  readonly items = this._items.asReadonly();

  /**
   * Numero di item nel carrello. Si ricalcola automaticamente quando
   * `_items` cambia, grazie alla reattivita dei signal.
   */
  readonly count = computed(() => this._items().length);

  /**
   * Somma dei prezzi degli item nel carrello.
   * Esempio di computed che attraversa tutto l'array per derivare un
   * valore aggregato. Angular memoizza il risultato: ricalcola solo
   * se `_items` cambia per reference.
   */
  readonly total = computed(() =>
    this._items().reduce((sum, p) => sum + p.price, 0),
  );

  /**
   * Aggiunge un prodotto al carrello.
   *
   * Usiamo `update` con spread per creare un NUOVO array invece di
   * mutare quello esistente: e fondamentale per la reattivita dei
   * signal (Angular confronta per reference).
   *
   * @param product - Prodotto da aggiungere (puo essere duplicato).
   */
  add(product: Product): void {
    this._items.update((arr) => [...arr, product]);
  }

  /**
   * Rimuove la PRIMA occorrenza con l'id dato.
   *
   * @param id - Id del prodotto da rimuovere.
   */
  remove(id: number): void {
    this._items.update((arr) => {
      const idx = arr.findIndex((p) => p.id === id);
      if (idx === -1) {
        return arr;
      }
      return [...arr.slice(0, idx), ...arr.slice(idx + 1)];
    });
  }

  /**
   * Svuota il carrello.
   */
  clear(): void {
    this._items.set([]);
  }
}
