import { Component, signal } from '@angular/core';
import { Heroe } from './heroe/heroe';

@Component({
  imports: [Heroe],
  selector: 'app-root',
  styleUrl: './app.css',
  templateUrl: './app.html',
})
export class App {
  protected readonly title = signal('03-Heroe');
}
