import { Component, signal } from '@angular/core';
import { Listado } from './listado/listado';

@Component({
  imports: [Listado],
  selector: 'app-root',
  styleUrl: './app.css',
  templateUrl: './app.html',
})
export class App {
  protected readonly title = signal('03-Heroe_Array');
  




}
