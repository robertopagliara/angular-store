import { Routes } from '@angular/router';
import { Cart } from './pages/cart/cart';
import { Home } from './pages/home/home';
import { NotFound } from './pages/not-found/not-found';

/**
 * Tabella delle route dell'applicazione (LAB 9.2).
 *
 * Da LAB 9.2 la feature "products" e LAZY LOADED:
 *  - il bundle iniziale NON include `ProductsList` e `ProductDetail`
 *  - quando l'utente naviga su `/products` Angular esegue il dynamic
 *    import del file `features/products/products.routes.ts` e
 *    monta le route della feature
 *  - vantaggio: prima pagina piu leggera, scaricamento on-demand
 *
 * Verifica in DevTools (tab Network): aprendo "/" non vedi un chunk
 * `products-routes-xxx.js`. Cliccando "Catalogo" parte la richiesta
 * di quel chunk al volo, una sola volta.
 */
export const routes: Routes = [
  {
    path: '',
    pathMatch: 'full',
    component: Home,
    title: 'AngularStore - Home',
  },
  {
    path: 'products',
    /**
     * `loadChildren` riceve una funzione che ritorna una Promise.
     * `import('...')` e un dynamic import: il bundler lo riconosce e
     * crea un chunk separato per il file importato.
     * Poi prendiamo l'export `PRODUCTS_ROUTES` e lo usiamo come
     * sotto-tabella di route relative a `/products`.
     */
    loadChildren: () =>
      import('./features/products/products.routes').then(
        (m) => m.PRODUCTS_ROUTES,
      ),
  },
  {
    path: 'cart',
    component: Cart,
    title: 'AngularStore - Carrello',
  },
  {
    // wildcard catch-all: SEMPRE ultima entry.
    path: '**',
    component: NotFound,
    title: 'AngularStore - Pagina non trovata',
  },
];
