import { Component, signal } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { ProductsList } from './products-list/products-list';

/**
 * Componente radice dell'applicazione AngularStore.
 *
 * Dopo l'estrazione del container `ProductsList` (LAB 3.2), `App` torna
 * a essere uno "scheletro" minimo: header, footer, router-outlet e il
 * tag del container che ospita la lista.
 *
 * Pattern container/presentational consolidato:
 *  - App = layout dell'applicazione (shell)
 *  - ProductsList = container della feature catalogo
 *  - ProductCard = presentational riusabile
 */
@Component({
  selector: 'app-root',
  imports: [RouterOutlet, ProductsList],
  templateUrl: './app.html',
  styleUrl: './app.css',
})
export class App {
  protected readonly title = signal('angularstore-solution');
  protected readonly storeName = 'AngularStore';
  protected readonly currency = 'EUR';
}
