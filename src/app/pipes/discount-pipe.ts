import { Pipe, PipeTransform } from '@angular/core';

/**
 * `discount` - pipe custom che applica uno sconto percentuale a un prezzo.
 *
 * Sintassi: `{{ price | discount:percent }}`
 * Esempio: `{{ 100 | discount:15 }}` -> 85.
 *
 * Concatenabile con `currency` per formattare l'output:
 *   `{{ price | discount:20 | currency:'EUR' }}`.
 *
 * Caratteristiche:
 *  - PURE (default): Angular ricalcola solo se `price` o `percent` cambiano
 *    per reference. Performante anche se usata su molti elementi.
 *  - DEFAULT su `percent`: se il padre omette il parametro, applichiamo
 *    automaticamente uno sconto del 10% (richiesta bonus del LAB).
 *  - GUARDIA su valori non validi: se `percent` non e tra 0 e 100
 *    inclusi, ritorna `price` invariato anziche un valore strano.
 */
@Pipe({
  name: 'discount',
})
export class DiscountPipe implements PipeTransform {
  /**
   * @param price - Prezzo originale, prima dello sconto.
   * @param percent - Percentuale di sconto (0-100). Default 10.
   * @returns Prezzo scontato, oppure il prezzo originale se la
   *          percentuale e fuori scala.
   */
  transform(price: number, percent: number = 10): number {
    if (percent < 0 || percent > 100) {
      return price;
    }
    return price * (1 - percent / 100);
  }
}
