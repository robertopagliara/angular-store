import { Component, signal } from '@angular/core';
import { RouterOutlet } from '@angular/router';

/**
 * Componente radice dell'applicazione AngularStore.
 *
 * Punto di ingresso dell'app: viene istanziato da `bootstrapApplication`
 * in `main.ts` e contiene il `<router-outlet />` dove vengono renderizzati
 * i componenti delle route attive.
 *
 * Per LAB 1.1 esponiamo tre proprieta di base che vengono mostrate via
 * interpolazione `{{ }}` nel template: nome dello store, numero di prodotti
 * in catalogo, valuta usata per i prezzi.
 */
@Component({
  selector: 'app-root',
  imports: [RouterOutlet],
  templateUrl: './app.html',
  styleUrl: './app.css',
})
export class App {
  /**
   * Titolo dell'app, generato di default da Angular CLI.
   * Lo lasciamo come signal per coerenza con il modello reattivo moderno.
   */
  protected readonly title = signal('angularstore-solution');

  /**
   * Nome dello store mostrato nell'header della home page.
   * Esempio di proprieta read-only letta nel template via interpolazione.
   */
  protected readonly storeName = 'AngularStore';

  /**
   * Numero di prodotti attualmente disponibili in catalogo.
   * Per ora hardcoded: nei prossimi moduli arrivera da un service.
   */
  protected readonly productCount = 12;

  /**
   * Codice ISO 4217 della valuta usata per i prezzi.
   * In Angular i valori si formattano con la `currency` pipe (Modulo 5).
   */
  protected readonly currency = 'EUR';
}
