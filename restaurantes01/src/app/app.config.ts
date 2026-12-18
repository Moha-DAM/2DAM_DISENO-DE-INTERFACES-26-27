import { ApplicationConfig, provideBrowserGlobalErrorListeners } from '@angular/core';
import { provideRouter, withComponentInputBinding } from '@angular/router';
import { routes } from './app.routes';
import { provideHttpClient } from '@angular/common/http';

export const appConfig: ApplicationConfig = {
  providers: [
    provideBrowserGlobalErrorListeners(),
    // withComponentInputBinding(): el :id de la ruta llega a un input() del componente
    provideRouter(routes, withComponentInputBinding()),
    // Paso 0: HttpClient para pedir los datos a json-server
    provideHttpClient(),
  ],
};
