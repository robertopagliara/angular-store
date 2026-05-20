import {
  ApplicationConfig,
  provideBrowserGlobalErrorListeners,
} from '@angular/core';
import { provideHttpClient, withFetch } from '@angular/common/http';
import { provideRouter } from '@angular/router';

import { routes } from './app.routes';

/**
 * Configurazione globale dell'applicazione.
 *
 * I provider qui dichiarati sono disponibili nell'INJECTOR ROOT:
 * vivono per tutta la vita dell'app e sono iniettabili da qualsiasi
 * componente o service standalone.
 *
 * - `provideBrowserGlobalErrorListeners()`: aggancia listener globali
 *   su `window.error` / `window.unhandledrejection` per loggare errori
 *   non gestiti.
 * - `provideRouter(routes)`: registra il router con le route dichiarate.
 * - `provideHttpClient(withFetch())`: abilita HttpClient per fare GET/POST/...
 *   Il `withFetch()` usa l'API Fetch del browser (moderna) al posto di XHR.
 */
export const appConfig: ApplicationConfig = {
  providers: [
    provideBrowserGlobalErrorListeners(),
    provideRouter(routes),
    provideHttpClient(withFetch()),
  ],
};
