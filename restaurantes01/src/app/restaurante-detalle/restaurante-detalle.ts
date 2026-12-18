import { Component, OnInit, inject, input, signal } from '@angular/core';
import { RouterLink } from '@angular/router';
import { Restaurante } from '../interfaces/restaurante';
import { Restaurantes } from '../services/restaurantes';

@Component({
  imports: [RouterLink],
  selector: 'app-restaurante-detalle',
  styleUrl: './restaurante-detalle.css',
  templateUrl: './restaurante-detalle.html',
})
export class RestauranteDetalle implements OnInit {
  private servicio = inject(Restaurantes);

  // El :id de la ruta detalle/:id llega aquí gracias a
  // withComponentInputBinding() en app.config.ts (Tema 02)
  id = input.required<string>();

  restaurante = signal<Restaurante | null>(null);
  cargando = signal(true);
  error = signal('');

  ngOnInit(): void {
    // Con F5 también funciona: se vuelve a pedir el restaurante con el id de la URL
    this.servicio.uno(this.id()).subscribe({
      next: (r) => {
        this.restaurante.set(r);
        this.cargando.set(false);
      },
      error: (err) => {
        console.error(err);
        this.error.set('No encontramos este restaurante');
        this.cargando.set(false);
      },
    });
  }

  // Paso 10: la web en una pestaña nueva
  abrirWeb(web: string): void {
    window.open(web, '_blank', 'noopener');
  }

  // Paso 11: la ubicación en Google Maps, con las coordenadas
  abrirMapa(r: Restaurante): void {
    const url = `https://www.google.com/maps/search/?api=1&query=${r.latwgs84},${r.lonwgs84}`;
    window.open(url, '_blank', 'noopener');
  }
}
