import { CurrencyPipe } from '@angular/common';
import { Component, OnInit, inject, signal } from '@angular/core';
import { ActivatedRoute, Router, RouterLink } from '@angular/router';
import { Product } from '../../../models/product.model';
import { ProductService } from '../../../services/product.service';

/**
 * ProductDetail - pagina di dettaglio prodotto (LAB 9.1).
 *
 * Evoluzione rispetto a LAB 4.2:
 *  - non riceve piu `productId` via @Input ma lo legge da
 *    `ActivatedRoute.paramMap` (sorgente: l'URL `/products/:id`)
 *  - non simula piu il fetch con setTimeout: chiama il vero
 *    `ProductService.getById()` (HttpClient verso json-server)
 *  - usa signal locali per lo stato (product, loading, error)
 *  - bottone "Torna alla lista" con `router.navigate(['/products'])`
 *
 * Mantenuto il pattern "loading state" via @if (product) / @else.
 */
@Component({
  selector: 'app-product-detail',
  imports: [CurrencyPipe, RouterLink],
  templateUrl: './product-detail.html',
  styleUrl: './product-detail.css',
})
export class ProductDetail implements OnInit {
  private readonly route = inject(ActivatedRoute);
  private readonly router = inject(Router);
  private readonly productService = inject(ProductService);

  /** Stato locale: prodotto corrente caricato. */
  protected readonly product = signal<Product | undefined>(undefined);
  /** Stato locale: errore di caricamento. */
  protected readonly errorMessage = signal<string | null>(null);

  ngOnInit(): void {
    /**
     * `paramMap` e un Observable: si sottoscrive ai cambi della URL.
     * Se l'utente naviga da /products/1 a /products/2, Angular RIUSA
     * l'istanza del componente cambiando solo i parametri. Senza
     * sottoscrizione perderemmo i cambi successivi.
     */
    this.route.paramMap.subscribe((params) => {
      const raw = params.get('id');
      const id = Number(raw);

      if (!raw || !Number.isFinite(id) || id <= 0) {
        this.errorMessage.set(`Id "${raw}" non valido.`);
        this.product.set(undefined);
        return;
      }

      this.loadProduct(id);
    });
  }

  /**
   * Recupera il dettaglio del prodotto dal service e aggiorna lo
   * stato locale (signal). In caso di 404 mostra un messaggio user-facing.
   *
   * @param id - Id del prodotto da caricare.
   */
  private loadProduct(id: number): void {
    this.errorMessage.set(null);
    this.product.set(undefined);
    this.productService.getById(id).subscribe({
      next: (p) => this.product.set(p),
      error: (err) => {
        this.errorMessage.set(
          `Impossibile caricare il prodotto ${id} (${err.status}).`,
        );
      },
    });
  }

  /**
   * Navigazione programmatica verso la lista.
   * Esempio di uso di `Router.navigate(['/path', param])`.
   */
  protected backToList(): void {
    this.router.navigate(['/products']);
  }
}
