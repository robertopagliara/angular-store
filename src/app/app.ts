import { Component, signal } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { ProductCard } from './product-card/product-card';

/**
 * Componente radice dell'applicazione AngularStore.
 *
 * Punto di ingresso dell'app: viene istanziato da `bootstrapApplication`
 * in `main.ts` e contiene il `<router-outlet />` dove vengono renderizzati
 * i componenti delle route attive.
 *
 * Per LAB 1.1 espone proprieta lette via interpolazione (storeName, ...).
 * Per LAB 2.1 importa e annida `ProductCard` per dimostrare la
 * NESTED COMPOSITION dei componenti standalone.
 */
@Component({
  selector: 'app-root',
  imports: [RouterOutlet, ProductCard],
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
