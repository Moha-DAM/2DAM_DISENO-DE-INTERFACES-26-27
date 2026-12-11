import { Service, inject } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { Restaurante } from '../interfaces/restaurante';

// Servicio Restaurantes: pide los datos a json-server.
// Los métodos solo preparan la petición y devuelven el Observable:
// la petición se envía cuando alguien hace subscribe().
@Service()
export class Restaurantes {
  private http = inject(HttpClient);
  private readonly API_URL = 'http://localhost:3000/locations';

  // Todos los restaurantes
  todos(): Observable<Restaurante[]> {
    return this.http.get<Restaurante[]>(this.API_URL);
  }

  // Un solo restaurante, por su id
  uno(id: string): Observable<Restaurante> {
    return this.http.get<Restaurante>(`${this.API_URL}/${id}`);
  }
}
