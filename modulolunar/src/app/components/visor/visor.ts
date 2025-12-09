import { Component, Input } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Mineral, FormatoSalida } from '../../model/mineral.model';
import { MineralService } from '../../services/mineral';

@Component({
  selector: 'app-visor',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './visor.html',
  styleUrl: './visor.scss'
})
export class VisorComponent {
  @Input() mineral: Mineral | null = null;
  @Input() formato: FormatoSalida = 'europeo';

  constructor(private mineralService: MineralService) {}

  getTemperaturaFormateada(): string {
    if (!this.mineral) return '';
    
    if (this.formato === 'americano') {
      const fahrenheit = this.mineralService.kelvinToFahrenheit(this.mineral.temperaturaFormacion);
      return `${fahrenheit.toFixed(2)}°F`;
    } else {
      const celsius = this.mineralService.kelvinToCelsius(this.mineral.temperaturaFormacion);
      return `${celsius.toFixed(2)}°C`;
    }
  }

  getTexto(claveEspanol: string, claveIngles: string): string {
    return this.formato === 'americano' ? claveIngles : claveEspanol;
  }

  getGrupoTraducido(): string {
    if (!this.mineral) return '';
    
    if (this.formato === 'americano') {
      const traducciones: Record<string, string> = {
        'igneas': 'Igneous',
        'metamorficas': 'Metamorphic',
        'sedimentarias': 'Sedimentary'
      };
      return traducciones[this.mineral.grupo];
    }
    
    const traducciones: Record<string, string> = {
      'igneas': 'Ígneas',
      'metamorficas': 'Metamórficas',
      'sedimentarias': 'Sedimentarias'
    };
    return traducciones[this.mineral.grupo];
  }

  getTamanoGranoTraducido(): string {
    if (!this.mineral) return '';
    
    if (this.formato === 'americano') {
      const traducciones: Record<string, string> = {
        'muy-grueso': 'Very coarse',
        'grueso': 'Coarse',
        'medio': 'Medium',
        'fino': 'Fine'
      };
      return traducciones[this.mineral.tamanoGrano];
    }
    
    const traducciones: Record<string, string> = {
      'muy-grueso': 'Muy grueso',
      'grueso': 'Grueso',
      'medio': 'Medio',
      'fino': 'Fino'
    };
    return traducciones[this.mineral.tamanoGrano];
  }

  getTexturaTraducida(): string {
    if (!this.mineral) return '';
    
    if (this.formato === 'americano') {
      const traducciones: Record<string, string> = {
        'vitrea': 'Vitreous',
        'afanitica': 'Aphanitic',
        'faneritica': 'Phaneritic'
      };
      return traducciones[this.mineral.textura];
    }
    
    const traducciones: Record<string, string> = {
      'vitrea': 'Vítrea',
      'afanitica': 'Afanítica',
      'faneritica': 'Fanerítica'
    };
    return traducciones[this.mineral.textura];
  }

  getClasificacionTraducida(): string {
    if (!this.mineral) return '';
    
    if (this.formato === 'americano') {
      const traducciones: Record<string, string> = {
        'construccion': 'Construction',
        'ornamentales': 'Ornamental',
        'utensilios': 'Tools',
        'machacadas': 'Crushed stones'
      };
      return traducciones[this.mineral.clasificacion];
    }
    
    const traducciones: Record<string, string> = {
      'construccion': 'Construcción',
      'ornamentales': 'Ornamentales',
      'utensilios': 'Utensilios',
      'machacadas': 'Machacadas'
    };
    return traducciones[this.mineral.clasificacion];
  }
}