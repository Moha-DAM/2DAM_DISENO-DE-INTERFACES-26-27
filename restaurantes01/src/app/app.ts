import { Component } from '@angular/core';
import { RouterLink, RouterOutlet } from '@angular/router';

// Componente raíz: cabecera con el logo, <router-outlet /> y pie
@Component({
  imports: [RouterOutlet, RouterLink],
  selector: 'app-root',
  styleUrl: './app.css',
  templateUrl: './app.html',
})
export class App {}
