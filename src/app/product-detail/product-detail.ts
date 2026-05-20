import {
  Component,
  Input,
  OnChanges,
  OnDestroy,
  OnInit,
  SimpleChanges,
} from '@angular/core';
import { Product } from '../models/product.model';

/**
 * ProductDetail - mostra il dettaglio di un prodotto (LAB 4.2).
 *
 * In questo LAB il "fetch" e simulato con `setTimeout(1000)` per
 * imitare la latenza di una chiamata HTTP. In M7 sostituiremo
 * il setTimeout con `ProductService.getById()` via HttpClient.
 *
 * Pattern dimostrato:
 *  - `ngOnInit`: posto canonico per il primo fetch dei dati.
 *  - `ngOnChanges`: rifa il fetch se l'`@Input() productId` cambia.
 *  - `ngOnDestroy`: cleanup del timer pendente per evitare leak.
 *  - `@if (product) ... @else { Caricamento... }` come "loading state".
 */
@Component({
  selector: 'app-product-detail',
  imports: [],
  templateUrl: './product-detail.html',
  styleUrl: './product-detail.css',
})
export class ProductDetail implements OnInit, OnChanges, OnDestroy {
  /**
   * Id del prodotto richiesto dal padre. Cambia per ricaricare il
   * dettaglio. Default 0 = "nessun prodotto selezionato".
   */
  @Input() productId = 0;

  /**
   * Prodotto correntemente caricato. `undefined` durante il loading.
   * Il template usa `@if (product)` per scegliere tra dettaglio e
   * placeholder di caricamento.
   */
  protected product: Product | undefined;

  /**
   * Riferimento al timer pendente, salvato per poterlo cancellare in
   * `ngOnDestroy` o quando un nuovo fetch viene innescato.
   */
  private timerId: ReturnType<typeof setTimeout> | undefined;

  ngOnInit(): void {
    console.log('[ProductDetail] ngOnInit - primo fetch per id', this.productId);
    this.fetchMock(this.productId);
  }

  /**
   * Rifa il fetch se `productId` cambia DOPO la prima inizializzazione.
   *
   * Senza questo handler, il componente caricherebbe il prodotto giusto
   * solo al primo render: i cambi successivi dell'input verrebbero
   * ignorati. Cancelliamo il timer pendente per evitare race condition.
   */
  ngOnChanges(changes: SimpleChanges): void {
    if (
      changes['productId'] &&
      !changes['productId'].firstChange
    ) {
      console.log(
        '[ProductDetail] productId cambiato:',
        changes['productId'].previousValue,
        '->',
        changes['productId'].currentValue,
      );
      this.cancelPendingTimer();
      this.product = undefined; // torna in stato "loading"
      this.fetchMock(this.productId);
    }
  }

  ngOnDestroy(): void {
    console.log('[ProductDetail] ngOnDestroy - cleanup timer pendente');
    this.cancelPendingTimer();
  }

  /**
   * Simula il fetch HTTP del dettaglio: dopo 1s setta `product` con
   * un oggetto mock derivato dall'`id` passato.
   *
   * @param id - Id del prodotto da "caricare".
   */
  private fetchMock(id: number): void {
    this.timerId = setTimeout(() => {
      this.product = {
        id,
        name: `Mock product #${id}`,
        price: 100 + id * 10,
        inStock: id % 2 === 1,
      };
      this.timerId = undefined;
    }, 1000);
  }

  /**
   * Cancella il timer pendente (se presente) per evitare che il setTimeout
   * scada DOPO che il componente e stato distrutto o dopo che e arrivato
   * un nuovo `productId` (race condition).
   */
  private cancelPendingTimer(): void {
    if (this.timerId !== undefined) {
      clearTimeout(this.timerId);
      this.timerId = undefined;
    }
  }
}
