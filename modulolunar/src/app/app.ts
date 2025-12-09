import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { ConfiguradorComponent } from './components/configurador/configurador';
import { TablaVisorComponent } from './components/tabla-visor/tabla-visor';
import { VisorComponent } from './components/visor/visor';
import { MineralService } from './services/mineral';
import { Mineral, CriterioValidacion, FormatoSalida, TipoFormulario } from './model/mineral.model';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [CommonModule, FormsModule, ConfiguradorComponent, TablaVisorComponent, VisorComponent],
  templateUrl: './app.html',
  styleUrl: './app.scss'
})
export class AppComponent implements OnInit {
  title = 'Módulo Lunar';
  minerals: Mineral[] = [];
  mineralActual: Mineral = this.getEmptyMineral();
  mineralSeleccionado: Mineral | null = null;
  modoEdicion: boolean = false;
  
  // Configuraciones
  criterioActual: CriterioValidacion = 'igneas';
  tipoFormulario: TipoFormulario = 'extendido';
  formatoSalida: FormatoSalida = 'europeo';

  constructor(private mineralService: MineralService) {}

  ngOnInit(): void {
    this.mineralService.minerals$.subscribe(minerals => {
      this.minerals = minerals;
    });

    this.mineralService.criterioActual$.subscribe(criterio => {
      this.criterioActual = criterio;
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

  handleSubmit(mineral: Mineral): void {
    if (this.modoEdicion) {
      this.mineralService.updateMineral(mineral.id, mineral);
    } else {
      this.mineralService.addMineral(mineral);
    }
    this.handleCancel();
  }

  handleEdit(mineral: Mineral): void {
    this.mineralActual = { ...mineral };
    this.modoEdicion = true;
    this.mineralSeleccionado = null;
    this.scrollToTop();
  }

  handleDelete(id: string): void {
    this.mineralService.deleteMineral(id);
    if (this.mineralSeleccionado?.id === id) {
      this.mineralSeleccionado = null;
    }
  }

  handleCancel(): void {
    this.mineralActual = this.getEmptyMineral();
    this.modoEdicion = false;
  }

  handleVerDetalle(mineral: Mineral): void {
    this.mineralSeleccionado = mineral;
  }

  onCriterioChange(): void {
    this.mineralService.setCriterio(this.criterioActual);
  }

  private scrollToTop(): void {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }
}