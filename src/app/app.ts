import { Component, signal } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { ProductsList } from './products-list/products-list';
import { Diagnostic } from './diagnostic/diagnostic';

/**
 * Componente radice dell'applicazione AngularStore.
 *
 * In aggiunta al pattern container/presentational consolidato in LAB 3.2,
 * LAB 4.1 monta un `Diagnostic` controllato da `@if` per OSSERVARE
 * l'ordine dei lifecycle hook nella console del browser:
 *  - constructor -> ngOnChanges -> ngOnInit -> ngAfterViewInit
 *  - su cambio label: ngOnChanges
 *  - su toggle off: ngOnDestroy
 */
@Component({
  selector: 'app-root',
  imports: [RouterOutlet, ProductsList, Diagnostic],
  templateUrl: './app.html',
  styleUrl: './app.css',
})
export class App {
  protected readonly title = signal('angularstore-solution');
  protected readonly storeName = 'AngularStore';
  protected readonly currency = 'EUR';

  /**
   * Flag che monta/smonta Diagnostic con `@if`. Toggle = forza la
   * creazione/distruzione del componente -> innesca i lifecycle hook.
   */
  protected show = true;

  /**
   * Valore corrente dell'input `label` passato a Diagnostic.
   * Modificarlo innesca `ngOnChanges` nel figlio (perche usa @Input
   * classico). Su `input()` signal-based servirebbe `effect()`.
   */
  protected myLabel = 'Demo';

  /**
   * Inverte la visibilita di Diagnostic.
   * Conseguenze osservabili in console:
   *  - on -> off: si attiva `ngOnDestroy`
   *  - off -> on: nuova istanza, partono constructor/onChanges/onInit/afterViewInit
   */
  protected toggleShow(): void {
    this.show = !this.show;
  }

  /**
   * Alterna l'input `label` tra due valori per innescare `ngOnChanges`.
   */
  protected toggleLabel(): void {
    this.myLabel = this.myLabel === 'Demo' ? 'Lab 4.1' : 'Demo';
  }
}
