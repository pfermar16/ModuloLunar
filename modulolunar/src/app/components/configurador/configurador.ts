import { Component, EventEmitter, Input, Output, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Mineral, TipoFormulario, CriterioValidacion } from '../../model/mineral.model';
import { MineralService } from '../../services/mineral';

@Component({
  selector: 'app-configurador',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './configurador.html',
  styleUrl: './configurador.scss'
})
export class ConfiguradorComponent implements OnInit {
  @Input() titulo: string = 'Configurar Mineral';
  @Input() mineral: Mineral = this.getEmptyMineral();
  @Input() modoEdicion: boolean = false;
  @Input() tipoFormulario: TipoFormulario = 'extendido';
  @Output() submitForm = new EventEmitter<Mineral>();
  @Output() cancelForm = new EventEmitter<void>();

  esValido: boolean = false;
  criterioActual: CriterioValidacion = 'igneas';

  constructor(private mineralService: MineralService) {}

  ngOnInit(): void {
    this.mineralService.criterioActual$.subscribe(criterio => {
      this.criterioActual = criterio;
      this.validarMineral();
    });
  }

  private getEmptyMineral(): Mineral {
    return {
      id: '',
      nombre: '',
      grupo: 'igneas',
      dureza: 5,
      tamanoGrano: 'medio',
      clasificacion: 'construccion',
      tamanoCristales: 5,
      temperaturaFormacion: 273,
      estructura: '',
      formaGranos: '',
      textura: 'vitrea'
    };
  }

  onInputChange(): void {
    this.validarMineral();
  }

  validarMineral(): void {
    this.esValido = this.mineralService.validarMineral(this.mineral, this.criterioActual);
  }

  onSubmit(): void {
    if (this.validateForm()) {
      this.submitForm.emit(this.mineral);
    }
  }

  onCancel(): void {
    this.cancelForm.emit();
  }

  private validateForm(): boolean {
    if (!this.mineral.id || !this.mineral.nombre) {
      alert('ID y Nombre son obligatorios');
      return false;
    }
    
    const idPattern = /^[A-Z]{2}[0-9]{4}[A-Z]{2}$/;
    if (!idPattern.test(this.mineral.id)) {
      alert('El ID debe seguir el formato LLDDDDLL (ej: AB1234CD)');
      return false;
    }
    
    return true;
  }

  getCriterioDescripcion(): string {
    switch (this.criterioActual) {
      case 'igneas':
        return 'Ígneas + Grano muy grueso';
      case 'metamorficas':
        return 'Metamórficas + Grano medio/fino + Textura vítrea';
      case 'sedimentarias':
        return 'Sedimentarias + Textura fanerítica';
      default:
        return '';
    }
  }
}