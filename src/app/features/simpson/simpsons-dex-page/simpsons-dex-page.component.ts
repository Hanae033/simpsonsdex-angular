import { Component, OnInit, OnDestroy } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Subscription } from 'rxjs';
import { SimpsonService, Personaje } from '../../../core/simpson.service';
import { NuevoPersonajeComponent } from '../nuevo-personaje/nuevo-personaje.component';

@Component({
  selector: 'app-simpsons-dex-page',
  standalone: true,
  imports: [
    CommonModule,             // *ngFor, *ngIf
    NuevoPersonajeComponent,  // <app-nuevo-personaje>
  ],
  templateUrl: './simpsons-dex-page.component.html',
  styleUrls: ['./simpsons-dex-page.component.css']
})
export class SimpsonsDexPageComponent implements OnInit, OnDestroy {

  personajes: Personaje[] = [];
  mostrarModal = false;
  private sub!: Subscription;

  constructor(private simpsonService: SimpsonService) {}

  ngOnInit(): void {
    this.sub = this.simpsonService.personajes$.subscribe(lista => {
      this.personajes = lista;
    });
  }

  ngOnDestroy(): void { this.sub?.unsubscribe(); }

  abrirModal(): void  { this.mostrarModal = true;  }
  cerrarModal(): void { this.mostrarModal = false; }
}