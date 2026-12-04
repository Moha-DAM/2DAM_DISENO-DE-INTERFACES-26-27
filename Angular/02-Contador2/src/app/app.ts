import { Component, signal } from '@angular/core';
import { RouterOutlet } from '@angular/router';

@Component({
  imports: [RouterOutlet],
  selector: 'app-root',
  styleUrl: './app.css',
  templateUrl: './app.html',
})
export class App {
  protected readonly title = signal('02-Contador2');
   numero : number = 10 ;
   base : number = 5 ;

  sumar(){
    this.numero = this.numero + this.base    
  }

  restar(){
    this.numero = this.numero - this.base   
  }
}
