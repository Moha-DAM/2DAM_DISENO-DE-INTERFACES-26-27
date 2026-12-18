import { Component, OnInit, inject, input, signal } from '@angular/core';
import { RouterLink } from '@angular/router';
import { Restaurante } from '../interfaces/restaurante';
import { Restaurantes } from '../services/restaurantes';

// Paso 6: página de un restaurante (ruta detalle/:id)
@Component({
  imports: [RouterLink],
  selector: 'app-restaurante-detalle',
  styleUrl: './restaurante-detalle.css',
  templateUrl: './restaurante-detalle.html',
})
export class RestauranteDetalle implements OnInit {
  private servicio = inject(Restaurantes);

  // El :id de la URL llega en un input()
  // (necesita withComponentInputBinding() en app.config.ts, Tema 02)
  id = input.required<string>();

  // Tres estados (Tema 01)
  restaurante = signal<Restaurante | null>(null);
  cargando = signal(true);
  error = signal('');

  // Con F5 también funciona: se vuelve a pedir el restaurante con el id de la URL
  ngOnInit(): void {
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

  // Paso 11: Google Maps con el nombre y la dirección, para que abra la ficha
  // del restaurante (con las coordenadas solo sale un punto sin nombre)
  abrirMapa(r: Restaurante): void {
    const lugar = `${r.documentName} ${r.address ?? ''} ${r.municipality}`;
    const url = `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(lugar)}`;
    window.open(url, '_blank', 'noopener');
  }
}
