import { Routes } from '@angular/router';
import { ProductDetail } from './product-detail/product-detail';
import { ProductsList } from './products-list/products-list';

/**
 * Route locali alla feature "products" (LAB 9.2).
 *
 * Questo file viene importato in lazy via `loadChildren` da
 * `src/app/app.routes.ts`. Angular scarica il chunk JS associato solo
 * quando l'utente naviga su `/products` (o sotto-path).
 *
 * Convenzione di naming: `<FEATURE>_ROUTES` esportata come array di Routes.
 * I path qui dentro sono RELATIVI al path padre (`/products`):
 *  - `''` -> /products
 *  - `':id'` -> /products/<id>
 */
export const PRODUCTS_ROUTES: Routes = [
  {
    path: '',
    component: ProductsList,
    title: 'AngularStore - Catalogo',
  },
  {
    path: ':id',
    component: ProductDetail,
    title: 'AngularStore - Dettaglio prodotto',
  },
];
