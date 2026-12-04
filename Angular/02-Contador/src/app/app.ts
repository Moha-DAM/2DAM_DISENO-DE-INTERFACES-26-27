import { Component, signal } from '@angular/core';

@Component({
  imports: [],
  selector: 'app-root',
  styleUrl: './app.css',
  templateUrl: './app.html',
})
export class App {
  protected readonly title = signal('02-Contador');
 
  numero : number = 10 ;

  sumar(){
    this.numero = this.numero + 1    
  }

  restar(){
    this.numero = this.numero - 1    
  }

}
