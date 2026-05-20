/**
 * Modello di dominio per un Prodotto del catalogo AngularStore.
 *
 * Definito come `interface` (non come `class`) per due motivi:
 *  - i modelli passano "di mano" tra padre, figlio e service: l'interface
 *    descrive la forma del dato senza overhead a runtime (in JavaScript
 *    scompare in compilazione).
 *  - costruire oggetti letterali `{ id, name, ... }` e piu pratico che
 *    `new Product(...)`.
 */
export interface Product {
  /**
   * Identificatore univoco. Numerico per compatibilita con json-server
   * (M7), dove la chiave `id` numerica e lo standard.
   */
  id: number;

  /**
   * Nome del prodotto mostrato nelle card del catalogo.
   */
  name: string;

  /**
   * Prezzo in unita della valuta corrente (EUR per il corso).
   * In M5 lo formatteremo con la `currency` pipe.
   */
  price: number;

  /**
   * Flag di disponibilita in magazzino.
   */
  inStock: boolean;

  /**
   * Descrizione testuale del prodotto (opzionale).
   * Da M5 viene mostrata in versione "preview" tagliata con la
   * `slice` pipe nei primi 80 caratteri.
   */
  description?: string;
}
