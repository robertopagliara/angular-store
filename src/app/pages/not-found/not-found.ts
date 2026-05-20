import { Component } from '@angular/core';
import { RouterLink } from '@angular/router';

/**
 * NotFound - pagina 404 (LAB 9.1).
 *
 * Renderizzata dalla wildcard route `**` di `app.routes.ts` quando
 * nessun'altra route matcha l'URL. Importante: la route ** deve essere
 * sempre l'ULTIMA dell'array, altrimenti intercetta tutto.
 */
@Component({
  selector: 'app-not-found',
  imports: [RouterLink],
  templateUrl: './not-found.html',
  styleUrl: './not-found.css',
})
export class NotFound {}
