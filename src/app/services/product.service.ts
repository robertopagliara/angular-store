import { Injectable } from '@angular/core';
import { Product } from '../models/product.model';

/**
 * ProductService - service di accesso al catalogo prodotti (LAB 7.1).
 *
 * In questa prima versione i dati sono HARDCODED in un array privato:
 * il service incapsula la sorgente in modo che i componenti che lo
 * usano non sappiano "da dove" arrivano i dati. In M7.2 sostituiremo
 * l'array con una chiamata a json-server via HttpClient: i componenti
 * NON dovranno cambiare riga di codice.
 *
 * Decoratore `@Injectable({ providedIn: 'root' })`:
 *  - registra il service nel root injector di Angular
 *  - viene istanziato UNA VOLTA (singleton) e condiviso da tutti
 *    i componenti che lo iniettano
 */
@Injectable({
  providedIn: 'root',
})
export class ProductService {
  /**
   * Catalogo prodotti privato. I componenti non vi accedono direttamente:
   * passano sempre per i metodi pubblici (`getAll`, `getById`, ...).
   */
  private readonly products: Product[] = [
    {
      id: 1,
      name: 'MacBook Pro 14"',
      price: 2499,
      inStock: true,
      description:
        'Portatile professionale con chip Apple Silicon, display Liquid Retina XDR e batteria fino a 18 ore.',
    },
    {
      id: 2,
      name: 'iPhone 15 Pro',
      price: 1239,
      inStock: true,
      description:
        'Smartphone top di gamma con chip A17 Pro, fotocamera 48MP e telaio in titanio.',
    },
    {
      id: 3,
      name: 'AirPods Pro',
      price: 279,
      inStock: false,
      description:
        'Auricolari wireless con cancellazione attiva del rumore e audio spaziale personalizzato.',
    },
    {
      id: 4,
      name: 'iPad Air',
      price: 779,
      inStock: true,
      description:
        'Tablet con chip M2, display Liquid Retina e supporto per Apple Pencil di seconda generazione.',
    },
    {
      id: 5,
      name: 'Apple Watch Ultra',
      price: 909,
      inStock: false,
      description:
        'Smartwatch sportivo con cassa in titanio, certificazione di robustezza e GPS preciso.',
    },
  ];

  /**
   * Ritorna l'intero catalogo prodotti.
   *
   * Ritorna una SHALLOW COPY (`[...this.products]`) per evitare che
   * i consumatori del service mutino accidentalmente l'array interno
   * con metodi come `.sort()` o `.push()`. Best practice da mantenere
   * anche in futuro, quando i dati arriveranno da HttpClient.
   *
   * @returns Una nuova lista di Product. L'ordine e quello di insert.
   */
  getAll(): Product[] {
    return [...this.products];
  }

  /**
   * Ritorna il singolo prodotto con l'id richiesto, oppure `undefined`
   * se nessuno corrisponde.
   *
   * @param id - Id numerico del prodotto da cercare.
   * @returns Il Product trovato o `undefined`.
   */
  getById(id: number): Product | undefined {
    return this.products.find((p) => p.id === id);
  }
}
