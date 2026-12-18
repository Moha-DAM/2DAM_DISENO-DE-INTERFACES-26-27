import { Routes } from '@angular/router';
import { RestauranteLista } from './restaurante-lista/restaurante-lista';
import { RestauranteDetalle } from './restaurante-detalle/restaurante-detalle';
import { NoEncontrada } from './no-encontrada/no-encontrada';

// Rutas (Tema 02). title = título de la pestaña del navegador
export const routes: Routes = [
  { path: '', component: RestauranteLista, title: 'Txotx · Restaurantes de Euskadi' },
  { path: 'detalle/:id', component: RestauranteDetalle, title: 'Txotx · Detalle' },
  // Página 404: '**' siempre la última (Angular usa la primera ruta que coincide)
  { path: '**', component: NoEncontrada, title: 'Txotx · Página no encontrada' },
];
