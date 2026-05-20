import { CurrencyPipe } from '@angular/common';
import { Component, inject, signal } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { ProductsList } from './products-list/products-list';
import { Diagnostic } from './diagnostic/diagnostic';
import { ProductDetail } from './product-detail/product-detail';
import { SearchForm } from './search-form/search-form';
import { SearchBox } from './search-box/search-box';
import { CartService } from './services/cart.service';

/**
 * Componente radice dell'applicazione AngularStore.
 *
 * Da LAB 8.2 inietta `CartService` per mostrare nel header il contatore
 * globale del carrello + il totale formattato con `currency` pipe.
 *
 * Esempio della potenza dei signal: quando un componente "altro" da
 * qualche parte (ProductsList) chiama `cartService.add(...)`, il
 * template di App si aggiorna automaticamente. Niente subscribe,
 * niente change detection manuale, niente BehaviorSubject.
 */
@Component({
  selector: 'app-root',
  imports: [
    RouterOutlet,
    ProductsList,
    Diagnostic,
    ProductDetail,
    SearchForm,
    SearchBox,
    CurrencyPipe,
  ],
  templateUrl: './app.html',
  styleUrl: './app.css',
})
export class App {
  /**
   * Service di carrello esposto come `protected` per consentire al
   * template di leggere `cartService.count()` e `cartService.total()`.
   * Lo stato vero vive nel service, App lo legge.
   */
  protected readonly cartService = inject(CartService);

  protected readonly title = signal('angularstore-solution');
  protected readonly storeName = 'AngularStore';
  protected readonly currency = 'EUR';

  /** Diagnostic playground (LAB 4.1). */
  protected show = true;
  protected myLabel = 'Demo';

  /** ProductDetail playground (LAB 4.2). */
  protected selectedId = 0;

  protected toggleShow(): void {
    this.show = !this.show;
  }

  protected toggleLabel(): void {
    this.myLabel = this.myLabel === 'Demo' ? 'Lab 4.1' : 'Demo';
  }

  protected onSelectedIdInput(event: Event): void {
    const target = event.target as HTMLInputElement;
    const parsed = Number(target.value);
    this.selectedId = Number.isFinite(parsed) ? parsed : 0;
  }
}
