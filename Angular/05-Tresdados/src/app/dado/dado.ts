import { Component, Input } from '@angular/core';

@Component({
  imports: [],
  selector: 'app-dado',
  styleUrl: './dado.css',
  templateUrl: './dado.html',
})
export class Dado {
  @Input() numDado1 : number = 0 ;
  @Input() numDado2 : number = 0 ;
  @Input() numDado3 : number = 0 ;
}
