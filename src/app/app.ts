import { Component, signal } from '@angular/core';
import { RouterOutlet } from '@angular/router';

/**
 * Forma del singolo prodotto del catalogo (definita inline per il LAB 2.2).
 * Verra estratta nei prossimi moduli in `src/app/models/product.model.ts`.
 */
interface ProductLite {
  id: number;
  name: string;
  price: number;
  inStock: boolean;
}

/**
 * Componente radice dell'applicazione AngularStore.
 *
 * LAB 1.1: proprieta semplici lette via interpolazione.
 * LAB 2.1: nested component `<app-product-card />` (3 istanze hardcoded).
 * LAB 2.2: lista dinamica di prodotti con CONTROL FLOW
 *          - `@for` per iterare con `track product.id` (obbligatorio)
 *          - `@if` per mostrare etichetta "Disponibile" / "Esaurito"
 *          - `@empty` per gestire il caso lista vuota
 *          - bottone "Svuota" che resetta l'array
 *
 * Nei LAB 2.2 NON usiamo piu `<app-product-card>` (i dati sarebbero
 * ancora hardcoded nel figlio): mostriamo i prodotti direttamente
 * nel template del padre via interpolazione. Da M3 in poi passeremo
 * i dati al figlio via `input()`.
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
   */
  protected readonly title = signal('angularstore-solution');

  /**
   * Nome dello store mostrato nell'header della home page.
   */
  protected readonly storeName = 'AngularStore';

  /**
   * Codice ISO 4217 della valuta usata per i prezzi.
   */
  protected readonly currency = 'EUR';

  /**
   * Catalogo prodotti corrente (LAB 2.2).
   *
   * Dichiarato come `protected` cosi e leggibile dal template ma non
   * dall'esterno del componente. Tipo esplicito `ProductLite[]` per
   * type-safety: ogni elemento deve avere tutti i campi richiesti.
   */
  protected products: ProductLite[] = [
    { id: 1, name: 'MacBook Pro 14"', price: 2499, inStock: true },
    { id: 2, name: 'iPhone 15 Pro', price: 1239, inStock: true },
    { id: 3, name: 'AirPods Pro', price: 279, inStock: false },
    { id: 4, name: 'iPad Air', price: 779, inStock: true },
    { id: 5, name: 'Apple Watch Ultra', price: 909, inStock: false },
  ];

  /**
   * Numero di prodotti correntemente in catalogo.
   * E una getter per restare in sync con l'array `products` quando
   * lo svuotiamo (vedi `clearProducts`).
   */
  protected get productCount(): number {
    return this.products.length;
  }

  /**
   * Svuota il catalogo (esercizio bonus LAB 2.2).
   *
   * Imposta `products` a un array vuoto: nel template, `@for` non
   * matcha piu nulla e si attiva il blocco `@empty`.
   */
  protected clearProducts(): void {
    this.products = [];
  }
}
