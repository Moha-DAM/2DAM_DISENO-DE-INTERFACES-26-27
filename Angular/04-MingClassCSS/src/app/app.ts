import { NgClass } from '@angular/common';
import { Component, signal } from '@angular/core';


@Component({
  imports: [NgClass],
  selector: 'app-root',
  styleUrl: './app.css',
  templateUrl: './app.html',
})
export class App {
  protected readonly title = signal('04-MingClassCSS');

  esExito : boolean = true
  msgExito : string = "Operacion exitosa!"
  msgError : string = "Error en la Operacion!"

  cambiarMsg(){
    this.esExito = !this.esExito;
  }

  //-------- Boton :
  esActivo : boolean = true ;

  cambiarEstadoBtn(){
      this.esActivo =  !this.esActivo ;
  } ;

}
