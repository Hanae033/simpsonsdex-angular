import { Component, EventEmitter, Output } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { CommonModule } from '@angular/common';
import { SimpsonService } from '../../../core/simpson.service';

@Component({
  selector: 'app-nuevo-personaje',
  standalone: true,
  imports: [FormsModule, CommonModule],
  templateUrl: './nuevo-personaje.component.html',
  styleUrls: ['./nuevo-personaje.component.css']
})
export class NuevoPersonajeComponent {

  @Output() cerrado = new EventEmitter<void>();

  // Variables sueltas para evitar problemas con el name=""
  nombre        = '';
  tipo          = '';
  color_de_pelo = '';

  guardando    = false;
  errorMensaje = '';

  constructor(private simpsonService: SimpsonService) {}

  guardar(): void {
    if (!this.nombre.trim())        { this.errorMensaje = 'El nombre es obligatorio'; return; }
    if (!this.tipo)                  { this.errorMensaje = 'El tipo es obligatorio'; return; }
    if (!this.color_de_pelo.trim()) { this.errorMensaje = 'El color de pelo es obligatorio'; return; }

    this.errorMensaje = '';
    this.guardando = true;

    const datos = {
      nombre:        this.nombre.trim(),
      tipo:          this.tipo,
      color_de_pelo: this.color_de_pelo.trim(),
    };

    this.simpsonService.addPersonaje(datos).subscribe({
      next: () => { this.guardando = false; this.cerrado.emit(); },
      error: (err) => {
        this.guardando = false;
        this.errorMensaje = 'Error al guardar. ¿Backend corriendo?';
        console.error('Errores:', err.error?.errors);
      }
    });
  }

  cancelar(): void { this.cerrado.emit(); }
}