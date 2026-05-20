import { Component } from '@angular/core';

/**
 * ProductCard - card di un prodotto in catalogo (LAB 2.1).
 *
 * Versione iniziale "minimale": nome, prezzo e disponibilita sono
 * proprieta hardcoded nella classe. Nei moduli successivi (M3 input/output)
 * questi dati arriveranno dal componente padre.
 *
 * Espone un bottone "Aggiungi al carrello" il cui click viene gestito
 * dal metodo `onAdd()` tramite EVENT BINDING `(click)`.
 *
 * Selector: `<app-product-card></app-product-card>`.
 */
@Component({
  selector: 'app-product-card',
  imports: [],
  templateUrl: './product-card.html',
  styleUrl: './product-card.css',
})
export class ProductCard {
  /**
   * Nome del prodotto mostrato nel titolo della card.
   */
  protected readonly name = 'MacBook Pro';

  /**
   * Prezzo del prodotto in unita della valuta corrente (qui EUR).
   * In M5 vedremo come formattarlo con la `currency` pipe.
   */
  protected readonly price = 2499;

  /**
   * Flag di disponibilita: true se il prodotto e in magazzino.
   * Mostrato come "Disponibile" / "Esaurito" in M2.2 con `@if`.
   */
  protected readonly inStock = true;

  /**
   * Handler del click sul bottone "Aggiungi al carrello".
   *
   * In questa versione si limita a loggare in console: nei moduli
   * successivi diventera un OUTPUT emesso al componente padre (M3).
   */
  protected onAdd(): void {
    console.log('Aggiunto:', this.name);
  }
}
