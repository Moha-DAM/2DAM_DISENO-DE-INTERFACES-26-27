import { Component } from '@angular/core';

@Component({
  imports: [],
  selector: 'app-listado',
  styleUrl: './listado.css',
  templateUrl: './listado.html',
})
export class Listado {

  heroes: string[] = ['Spiderman', 'Ironman', 'Hulk', 'Thor'];
  heroeBorrado: string = "";
  msgHeroe: string = "No has borrado nada";

  BorrarTodos() {
    this.heroes = [];
    this.heroeBorrado = "";
    this.msgHeroe = "En cualquier otro caso";
  }

  AnadirTodos() {
    this.heroes = ['Spiderman', 'Ironman', 'Hulk', 'Thor'];
    this.heroeBorrado = "";
    this.msgHeroe = "No has borrado nada";
  }

  BorrarPrimero() {
    const borrado = this.heroes.shift();
    if (borrado) {
      this.msgHeroe = "HEROE BORRADO";
      this.heroeBorrado = borrado;
    } else {
      this.msgHeroe = "En cualquier otro caso";
      this.heroeBorrado = "";
    }
  }

  BorrarUltimo() {
    const borrado = this.heroes.pop();
    if (borrado) {
      this.msgHeroe = "HEROE BORRADO";
      this.heroeBorrado = borrado;
    } else {
      this.msgHeroe = "En cualquier otro caso";
      this.heroeBorrado = "";
    }
  }
}