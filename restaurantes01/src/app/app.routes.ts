import { Routes } from '@angular/router';
import { RestauranteLista } from './restaurante-lista/restaurante-lista';
import { RestauranteDetalle } from './restaurante-detalle/restaurante-detalle';
import { NoEncontrada } from './no-encontrada/no-encontrada';

export const routes: Routes = [
  { path: '', component: RestauranteLista, title: 'txotx · Restaurantes de Euskadi' },
  { path: 'detalle/:id', component: RestauranteDetalle, title: 'txotx · Detalle' },
  // '**' siempre la última: Angular usa la primera ruta que coincide
  { path: '**', component: NoEncontrada, title: 'txotx · Página no encontrada' },
];
