import { Component, signal } from '@angular/core';
import { Dado } from './dado/dado';

@Component({
  imports: [Dado],
  selector: 'app-root',
  styleUrl: './app.css',
  templateUrl: './app.html',
})
export class App {
  protected readonly title = signal('Tresdados');

  valorDado1 : number = 0 ;
  valorDado2 : number = 0 ;
  valorDado3 : number = 0 ;

  resultado : string = " "

 tirar(){
    this.valorDado1 = Math.floor(Math.random() * 6) + 1;
    this.valorDado2 = Math.floor(Math.random() * 6) + 1 ;
    this.valorDado3 = Math.floor(Math.random() * 6) + 1 ;

    if(this.valorDado1 === this.valorDado2  && this.valorDado2 === this.valorDado3 ){
      this.resultado = "Has ganado"
    }else{
      this.resultado = "Has perdido"
    }
 }


}
