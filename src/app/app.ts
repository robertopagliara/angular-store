import { CurrencyPipe } from '@angular/common';
import { Component, inject, signal } from '@angular/core';
import { RouterLink, RouterLinkActive, RouterOutlet } from '@angular/router';
import { CartService } from './services/cart.service';

/**
 * Componente radice dell'applicazione AngularStore (LAB 9.1).
 *
 * Da LAB 9.1 App e una SHELL pulita:
 *  - header con brand + badge del carrello
 *  - NavBar con `routerLink` + `routerLinkActive` per evidenziare la
 *    pagina corrente
 *  - `<router-outlet />` come placeholder dove Angular monta i
 *    componenti delle route attive (Home, ProductsList, ProductDetail,
 *    NotFound)
 *  - footer informativo
 *
 * Le demo dei moduli precedenti (Diagnostic, ProductDetail playground,
 * SearchForm, SearchBox) sono spostate dentro `Home` per non
 * inquinare la shell con widget di studio.
 */
@Component({
  selector: 'app-root',
  imports: [
    RouterOutlet,
    RouterLink,
    RouterLinkActive,
    CurrencyPipe,
  ],
  templateUrl: './app.html',
  styleUrl: './app.css',
})
export class App {
  protected readonly cartService = inject(CartService);
  protected readonly title = signal('angularstore-solution');
  protected readonly storeName = 'AngularStore';
}
