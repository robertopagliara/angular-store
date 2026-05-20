import {
  AfterViewInit,
  Component,
  Input,
  OnChanges,
  OnDestroy,
  OnInit,
  SimpleChanges,
} from '@angular/core';

/**
 * Diagnostic - componente di studio dei lifecycle hooks (LAB 4.1).
 *
 * Implementa volontariamente tutti gli hook principali e logga in
 * console quando ognuno viene invocato. Usato per OSSERVARE l'ordine
 * di esecuzione di Angular nel ciclo di vita di un componente.
 *
 * NB: usiamo intenzionalmente la sintassi CLASSICA con `@Input()`
 * decorator (non `input()` signal-based), perche `ngOnChanges` si
 * attiva SOLO con `@Input()`. Con `input()` signal-based occorre
 * usare `effect()` per reagire ai cambi (vedremo in M8).
 */
@Component({
  selector: 'app-diagnostic',
  imports: [],
  templateUrl: './diagnostic.html',
  styleUrl: './diagnostic.css',
})
export class Diagnostic
  implements OnInit, OnDestroy, OnChanges, AfterViewInit
{
  /**
   * Label arbitraria ricevuta dal padre. Cambia per innescare
   * `ngOnChanges` e osservare i dettagli del cambio.
   */
  @Input() label = 'default';

  constructor() {
    console.log('[Diagnostic] constructor - allocazione classe');
  }

  /**
   * Chiamato PRIMA di `ngOnInit` e ad ogni cambio successivo di un
   * `@Input()`. `SimpleChanges` contiene `previousValue`, `currentValue`
   * e `firstChange` per ogni input cambiato.
   */
  ngOnChanges(changes: SimpleChanges): void {
    console.log('[Diagnostic] ngOnChanges:', changes);
  }

  /**
   * Chiamato UNA VOLTA, dopo che gli `@Input()` sono stati settati.
   * Posto ideale per fetch dati iniziali (M7) o inizializzazioni
   * che dipendono dagli input.
   */
  ngOnInit(): void {
    console.log('[Diagnostic] ngOnInit - input "label" =', this.label);
  }

  /**
   * Chiamato dopo il primo rendering del template nel DOM.
   * Posto ideale per accedere a elementi DOM via `@ViewChild` o
   * per inizializzare librerie esterne (es. Chart.js).
   */
  ngAfterViewInit(): void {
    console.log('[Diagnostic] ngAfterViewInit - template renderizzato');
  }

  /**
   * Chiamato all'uscita di scena del componente (es. l'`@if` del padre
   * diventa falso, l'utente cambia route, l'elemento del `@for` viene
   * rimosso). Posto per pulire risorse: subscription, timer, listener.
   */
  ngOnDestroy(): void {
    console.log('[Diagnostic] ngOnDestroy - rimozione del componente');
  }
}
