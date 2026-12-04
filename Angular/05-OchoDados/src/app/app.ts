import { Component, signal } from '@angular/core';
import { Dado } from './dado/dado';
import { DecimalPipe } from '@angular/common';

@Component({
  imports: [Dado, DecimalPipe],
  selector: 'app-root',
  styleUrl: './app.css',
  templateUrl: './app.html',
})
export class App {
  protected readonly title = signal('ochoDados');

  dadosPadre: number[] = [1, 1, 1, 1, 1, 1, 1, 1];
  numeros: number[] = [1, 2, 3, 4, 5, 6];
  veces: number[] = [0, 0, 0, 0, 0, 0];
  porcentajes: number[] = [0, 0, 0, 0, 0, 0];
  esIgual: boolean = false;

  // Al abrir la página, calculamos con los dados iniciales
  constructor() {
    this.comprobarNumIgual();
    this.numeroVeces();
  }

  tirar() {
    for (let i = 0; i < 8; i++) {
      this.dadosPadre[i] = Math.floor(Math.random() * 6) + 1;
    }

    this.comprobarNumIgual();
    this.numeroVeces();
  }

  comprobarNumIgual() {
    this.esIgual = true;
    for (let i = 1; i < this.dadosPadre.length; i++) {
      if (this.dadosPadre[i] !== this.dadosPadre[0]) {
        this.esIgual = false;
      }
    }
  }

  numeroVeces() {
    // Volvemos a 0 en cada tirada
    this.veces = [0, 0, 0, 0, 0, 0];
    this.porcentajes = [0, 0, 0, 0, 0, 0];

    for (let i = 0; i < this.numeros.length; i++) {
      for (let j = 0; j < this.dadosPadre.length; j++) {
        if (this.numeros[i] === this.dadosPadre[j]) {
          this.veces[i]++;
        }
      }
      // Cuando termina el for de dentro, calculamos el porcentaje
      this.porcentajes[i] = (this.veces[i] / this.dadosPadre.length) * 100;
    }
  }
}