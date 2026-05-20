import { Routes } from '@angular/router';
import { Home } from './pages/home/home';
import { NotFound } from './pages/not-found/not-found';
import { ProductDetail } from './product-detail/product-detail';
import { ProductsList } from './products-list/products-list';

/**
 * Tabella delle route dell'applicazione (LAB 9.1).
 *
 * Pattern di matching:
 *  - ordine TOP-DOWN: la prima route che matcha vince
 *  - `path: ''` matcha la root con `pathMatch: 'full'` (URL = "/")
 *  - `path: 'products/:id'` matcha SEMPRE PRIMA di `path: 'products'`
 *  - `path: '**'` (wildcard) DEVE essere ultima: matcha tutto.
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
    component: ProductsList,
    title: 'AngularStore - Catalogo',
  },
  {
    path: 'products/:id',
    component: ProductDetail,
    title: 'AngularStore - Dettaglio prodotto',
  },
  {
    // wildcard catch-all: SEMPRE ultima entry.
    path: '**',
    component: NotFound,
    title: 'AngularStore - Pagina non trovata',
  },
];
