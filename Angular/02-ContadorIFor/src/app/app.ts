import { Component, signal } from '@angular/core';

@Component({
  imports: [],
  selector: 'app-root',
  styleUrl: './app.css',
  templateUrl: './app.html',
})
export class App {
  protected readonly title = signal('02-ContadorIFor');

  edad : number = 1

  sueldos : number [] = [1200 , 5522 , 6660]
 
}
