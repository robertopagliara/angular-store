import { CurrencyPipe, JsonPipe } from '@angular/common';
import { Component, inject, signal } from '@angular/core';
import { takeUntilDestroyed } from '@angular/core/rxjs-interop';
import {
  AbstractControl,
  FormBuilder,
  ReactiveFormsModule,
  ValidationErrors,
  Validators,
} from '@angular/forms';
import { Product } from '../models/product.model';
import { ProductService } from '../services/product.service';

/**
 * Validatore custom: impedisce di usare "test" come query di ricerca.
 *
 * I validatori in Reactive Forms sono semplici funzioni che ricevono
 * un `AbstractControl` (FormControl, FormGroup, FormArray) e ritornano:
 *  - `null` se il valore e valido
 *  - un oggetto `ValidationErrors` (es. `{ forbidden: true }`) altrimenti
 *
 * Il nome della chiave dell'oggetto e quello che useremo nel template
 * per identificare l'errore: `control.errors?.['forbidden']`.
 *
 * @param control - Il FormControl da validare.
 * @returns `null` se valido, `{ forbidden: true }` se invalido.
 */
function forbiddenWordValidator(
  control: AbstractControl,
): ValidationErrors | null {
  const value = (control.value as string | null)?.trim().toLowerCase();
  return value === 'test' ? { forbidden: true } : null;
}

/**
 * SearchForm - form di ricerca prodotti (LAB 6).
 *
 * Esempio canonico di Reactive Form in Angular moderno:
 *  - FormBuilder iniettato con `inject()`
 *  - FormGroup con due controlli: query (required + minLength + custom) e category
 *  - validazione mostrata nel template solo dopo `touched`
 *  - bottone Cerca disabilitato finche il form non e valido
 *  - `valueChanges` di `query` sottoscritto con `takeUntilDestroyed()`
 *    per fare log reattivo senza leak
 *  - debug visivo con `{{ searchForm.value | json }}`
 */
@Component({
  selector: 'app-search-form',
  imports: [ReactiveFormsModule, JsonPipe, CurrencyPipe],
  templateUrl: './search-form.html',
  styleUrl: './search-form.css',
})
export class SearchForm {
  private readonly fb = inject(FormBuilder);
  private readonly productService = inject(ProductService);

  /** Risultati della ricerca aggiornati in tempo reale. */
  protected readonly results = signal<Product[]>([]);

  /**
   * FormGroup principale.
   * Sintassi compatta del FormBuilder: `[valoreIniziale, validatori]`.
   *  - `query`: required + minLength(2) + custom `forbiddenWordValidator`
   *  - `category`: opzionale (nessun validatore)
   */
  protected readonly searchForm = this.fb.group({
    query: [
      '',
      [
        Validators.required,
        Validators.minLength(2),
        forbiddenWordValidator,
      ],
    ],
    category: [''],
  });

  constructor() {
    /**
     * Sottoscrizione reattiva ai cambi di valore del controllo `query`.
     *
     * `takeUntilDestroyed()` (rxjs-interop di Angular 16+) chiude la
     * subscription automaticamente al destroy del componente: zero
     * boilerplate, zero leak. Va chiamato in INJECTION CONTEXT: qui
     * il costruttore va benissimo.
     */
    this.searchForm.controls.query.valueChanges
      .pipe(takeUntilDestroyed())
      .subscribe((value) => {
        console.log('[SearchForm] query cambiata:', value);
        this.results.set(this.productService.search(value ?? ''));
      });
  }

  /**
   * Handler del submit del form.
   * Per ora si limita a loggare: in M7+ chiamerebbe un service di ricerca.
   */
  protected onSubmit(): void {
    if (this.searchForm.invalid) {
      return;
    }
    console.log('[SearchForm] submit:', this.searchForm.value);
  }
}
