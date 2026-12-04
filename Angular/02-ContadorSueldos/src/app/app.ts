import { Component, signal } from '@angular/core';
import { RouterOutlet } from '@angular/router';

@Component({
  imports: [RouterOutlet],
  selector: 'app-root',
  styleUrl: './app.css',
  templateUrl: './app.html',
})
 
export class App {
  protected readonly title = signal('02-ContadorSueldos');

  nombre: string = 'Jorge';
  edad: number = 18;
  sueldos: number[] = [4000, 12000, 125];
  activo: boolean = true;
  url: string = 'Ir a GOOGLE';
  enlace: string = 'https://www.google.com/?hl=es';

  // Método que consulta el valor de la propiedad activo
  esActivo(): string {
    if (this.activo) {
      return 'Trabajador activo';
    } else {
      return 'Trabajador inactivo';
    }
  }

  // EJERCICIO 1: suma de sueldos con for
  suma1(): number {
    let total = 0;
    for (const s of this.sueldos) {
      total = total + s;
    }
    return total;
  }

  // EJERCICIO 2: suma de sueldos con forEach y expresión lambda
  suma2(): number {
    let total = 0;
    this.sueldos.forEach((s) => {
      total = total + s;
    });
    return total;
  }
    

}
