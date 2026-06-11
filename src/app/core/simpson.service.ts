import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { BehaviorSubject, Observable, of } from 'rxjs';
import { tap, catchError } from 'rxjs/operators';
import { environment } from '../../environments/environment.prod';


export interface Personaje {
  id?:           number;
  nombre:        string;
  tipo:          string;
  color_de_pelo: string;
}

@Injectable({ providedIn: 'root' })
export class SimpsonService {

  // ⚠️ URL exacta del backend Laravel
  // Para que Angular pueda guardar, Laravel necesita tener rutas API
  // Ver sección "Añadir rutas API a Laravel" más abajo
 private apiUrl = `${environment.apiUrl}/personajes`;

  // BehaviorSubject: estado reactivo de la lista
  private personajesSubject = new BehaviorSubject<Personaje[]>([]);
  personajes$ = this.personajesSubject.asObservable();

  constructor(private http: HttpClient) {
    this.cargarPersonajes();
  }

  cargarPersonajes(): void {
    this.http.get<Personaje[]>(this.apiUrl)
      .pipe(catchError(() => of([])))
      .subscribe(lista => this.personajesSubject.next(lista));
  }

  getPersonajes(): Observable<Personaje[]> {
    return this.http.get<Personaje[]>(this.apiUrl);
  }

  addPersonaje(personaje: Personaje): Observable<Personaje> {
    return this.http.post<Personaje>(this.apiUrl, personaje).pipe(
      tap(nuevo => {
        const actual = this.personajesSubject.getValue();
        this.personajesSubject.next([...actual, nuevo]);
      })
    );
  }
}