import { Component, signal } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { ProductsList } from './products-list/products-list';
import { Diagnostic } from './diagnostic/diagnostic';
import { ProductDetail } from './product-detail/product-detail';
import { SearchForm } from './search-form/search-form';
import { SearchBox } from './search-box/search-box';

/**
 * Componente radice dell'applicazione AngularStore.
 *
 * Aggiunge il playground di LAB 4.2:
 *  - input numerico legato a `selectedId` (event binding "input")
 *  - `<app-product-detail>` montato solo se `selectedId > 0`
 *  - cambiando l'id si innesca `ngOnChanges` nel figlio
 *  - portando a 0 si smonta il figlio e parte `ngOnDestroy`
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
  ],
  templateUrl: './app.html',
  styleUrl: './app.css',
})
export class App {
  protected readonly title = signal('angularstore-solution');
  protected readonly storeName = 'AngularStore';
  protected readonly currency = 'EUR';

  /** Diagnostic playground (LAB 4.1). */
  protected show = true;
  protected myLabel = 'Demo';

  /**
   * Id del prodotto selezionato per il dettaglio (LAB 4.2).
   * 0 = nessuna selezione: ProductDetail non viene renderizzato.
   */
  protected selectedId = 0;

  protected toggleShow(): void {
    this.show = !this.show;
  }

  protected toggleLabel(): void {
    this.myLabel = this.myLabel === 'Demo' ? 'Lab 4.1' : 'Demo';
  }

  /**
   * Handler dell'evento `input` sull'input numerico.
   *
   * Convertiamo manualmente il valore in number perche un input HTML
   * espone sempre `value: string`. Senza FormsModule (M6) non possiamo
   * ancora usare `[(ngModel)]`: useremo property+event binding.
   *
   * @param event - L'evento DOM emesso dall'input number.
   */
  protected onSelectedIdInput(event: Event): void {
    const target = event.target as HTMLInputElement;
    const parsed = Number(target.value);
    this.selectedId = Number.isFinite(parsed) ? parsed : 0;
  }
}
