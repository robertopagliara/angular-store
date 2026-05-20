/**
 * Modello di dominio per un Prodotto del catalogo AngularStore.
 *
 * Definito come `interface` (non come `class`) per due motivi:
 *  - in Angular i modelli di dati passano "di mano" tra padre, figlio e
 *    service: un'interface descrive la forma del dato senza overhead a
 *    runtime (in JavaScript scompare in compilazione).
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
   * La formattazione visiva avverra con la `currency` pipe in M5.
   */
  price: number;

  /**
   * Flag di disponibilita in magazzino.
   * Mostrato come badge "Disponibile"/"Esaurito" via `@if`.
   */
  inStock: boolean;
}
