import { Component } from '@angular/core';
import { RouterLink } from '@angular/router';

// Página 404: la muestra la ruta comodín '**' (Tema 02)
@Component({
  imports: [RouterLink],
  selector: 'app-no-encontrada',
  styleUrl: './no-encontrada.css',
  templateUrl: './no-encontrada.html',
})
export class NoEncontrada {}
