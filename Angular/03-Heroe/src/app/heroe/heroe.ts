import { Component, OnInit } from '@angular/core';

@Component({
  imports: [],
  selector: 'app-heroe',
  styleUrl: './heroe.css',
  templateUrl: './heroe.html',
})
export class Heroe implements OnInit{

  nombre : string = "Mohammed" ;
  edad : number = 45 ;

  constructor(){
    console.log("constructor")
  }

  ngOnInit() : void{
    console.log("OnInit")
  }

     // get: nombre en mayúsculas (sin paréntesis en el HTML)
  get nombre1(): string {
    return this.nombre.toUpperCase();
  }

  // Método: nombre y edad (con paréntesis en el HTML)
  obtenerNombre(): string {
    return this.nombre + ' - ' + this.edad;
  }

  cambiarHeroe(): void {
    this.nombre = 'Spiderman';
  }

  cambiarEdad(): void {
    this.edad = 30;
    console.log('Hola');
  }
}
