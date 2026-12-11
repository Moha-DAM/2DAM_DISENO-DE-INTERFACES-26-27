import { Service, inject } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { Restaurante } from '../interfaces/restaurante';

@Service()
export class Restaurantes {

    private http = inject(HttpClient);
    private readonly API_URL = 'http://localhost:3000/locations';

    todos(): Observable<Restaurante[]> {
        return this.http.get<Restaurante[]>(this.API_URL);
    }

    uno(id: string): Observable<Restaurante> {
        return this.http.get<Restaurante>(`${this.API_URL}/${id}`);
    }
}
