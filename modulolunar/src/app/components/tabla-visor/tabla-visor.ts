import { Component, EventEmitter, Input, Output } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Mineral, CriterioValidacion } from '../../model/mineral.model';
import { MineralService } from '../../services/mineral';

@Component({
  selector: 'app-tabla-visor',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './tabla-visor.html',
  styleUrl: './tabla-visor.scss'
})
export class TablaVisorComponent {
  @Input() minerals: Mineral[] = [];
  @Input() criterioActual: CriterioValidacion = 'igneas';
  @Output() editMineral = new EventEmitter<Mineral>();
  @Output() deleteMineral = new EventEmitter<string>();
  @Output() verDetalle = new EventEmitter<Mineral>();

  constructor(private mineralService: MineralService) {}

  esValido(mineral: Mineral): boolean {
    return this.mineralService.validarMineral(mineral, this.criterioActual);
  }

  getGrupoLabel(grupo: string): string {
    const labels: Record<string, string> = {
      'igneas': 'Ígneas',
      'metamorficas': 'Metamórficas',
      'sedimentarias': 'Sedimentarias'
    };
    return labels[grupo] || grupo;
  }

  getTamanoGranoLabel(tamano: string): string {
    const labels: Record<string, string> = {
      'muy-grueso': '> 30mm',
      'grueso': '5-30mm',
      'medio': '2-5mm',
      'fino': '< 2mm'
    };
    return labels[tamano] || tamano;
  }

  getClasificacionLabel(clasificacion: string): string {
    const labels: Record<string, string> = {
      'construccion': 'Construcción',
      'ornamentales': 'Ornamentales',
      'utensilios': 'Utensilios',
      'machacadas': 'Machacadas'
    };
    return labels[clasificacion] || clasificacion;
  }

  onEdit(mineral: Mineral): void {
    this.editMineral.emit(mineral);
  }

  onDelete(id: string): void {
    if (confirm('¿Estás seguro de eliminar este mineral?')) {
      this.deleteMineral.emit(id);
    }
  }

  onVerDetalle(mineral: Mineral): void {
    this.verDetalle.emit(mineral);
  }
}