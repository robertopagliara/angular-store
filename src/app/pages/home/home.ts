import { Component } from '@angular/core';
import { RouterLink } from '@angular/router';
import { SearchBox } from '../../search-box/search-box';
import { SearchForm } from '../../search-form/search-form';

/**
 * Home - landing page dell'app AngularStore (LAB 9.1).
 *
 * Aggrega le demo "fuori-flow" del corso che prima vivevano in App:
 *  - SearchForm (LAB 6, Reactive Form di base)
 *  - SearchBox (LAB 8.1, search reattiva con RxJS)
 *
 * Lascia ad App solo il ruolo di SHELL (header + navbar + footer
 * + router-outlet). Pattern moderno: ogni route ha la sua "page".
 */
@Component({
  selector: 'app-home',
  imports: [RouterLink, SearchForm, SearchBox],
  templateUrl: './home.html',
  styleUrl: './home.css',
})
export class Home {}
