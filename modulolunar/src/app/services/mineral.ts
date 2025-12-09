import { Injectable, PLATFORM_ID, Inject } from '@angular/core';
import { isPlatformBrowser } from '@angular/common';
import { BehaviorSubject, Observable } from 'rxjs';
import { Mineral, CriterioValidacion } from '../model/mineral.model';

@Injectable({
  providedIn: 'root'
})
export class MineralService {
  private mineralsSubject = new BehaviorSubject<Mineral[]>([]);
  public minerals$: Observable<Mineral[]> = this.mineralsSubject.asObservable();

  private criterioActualSubject = new BehaviorSubject<CriterioValidacion>('igneas');
  public criterioActual$: Observable<CriterioValidacion> = this.criterioActualSubject.asObservable();

  private isBrowser: boolean;

  constructor(@Inject(PLATFORM_ID) private platformId: Object) {
    this.isBrowser = isPlatformBrowser(this.platformId);
    this.loadFromStorage();
  }

  private loadFromStorage(): void {
    if (!this.isBrowser) {
      return;
    }

    try {
      const stored = localStorage.getItem('lunar-minerals');
      if (stored) {
        this.mineralsSubject.next(JSON.parse(stored));
      }
    } catch (error) {
      console.error('Error loading minerals:', error);
      this.mineralsSubject.next([]);
    }
  }

  private saveToStorage(minerals: Mineral[]): void {
    if (!this.isBrowser) {
      return;
    }

    try {
      localStorage.setItem('lunar-minerals', JSON.stringify(minerals));
    } catch (error) {
      console.error('Error saving minerals:', error);
    }
  }

  getMinerals(): Mineral[] {
    return this.mineralsSubject.value;
  }

  addMineral(mineral: Mineral): void {
    const minerals = [...this.mineralsSubject.value, mineral];
    this.mineralsSubject.next(minerals);
    this.saveToStorage(minerals);
  }

  updateMineral(id: string, updatedMineral: Mineral): void {
    const minerals = this.mineralsSubject.value.map(m => 
      m.id === id ? updatedMineral : m
    );
    this.mineralsSubject.next(minerals);
    this.saveToStorage(minerals);
  }

  deleteMineral(id: string): void {
    const minerals = this.mineralsSubject.value.filter(m => m.id !== id);
    this.mineralsSubject.next(minerals);
    this.saveToStorage(minerals);
  }

  getMineral(id: string): Mineral | undefined {
    return this.mineralsSubject.value.find(m => m.id === id);
  }

  setCriterio(criterio: CriterioValidacion): void {
    this.criterioActualSubject.next(criterio);
  }

  getCriterioActual(): CriterioValidacion {
    return this.criterioActualSubject.value;
  }

  validarMineral(mineral: Mineral, criterio: CriterioValidacion): boolean {
    switch (criterio) {
      case 'igneas':
        // Criterio Ígneas: Roca de grupo ígneas, Grano muy grueso
        return mineral.grupo === 'igneas' && mineral.tamanoGrano === 'muy-grueso';
      
      case 'metamorficas':
        // Criterio Metamórficas: Rocas de grupo Metamórfica, Grano medio o fino, Textura Vítrea
        return mineral.grupo === 'metamorficas' && 
               (mineral.tamanoGrano === 'medio' || mineral.tamanoGrano === 'fino') && 
               mineral.textura === 'vitrea';
      
      case 'sedimentarias':
        // Criterio Sedimentaria: Rocas de grupo sedimentaria, Textura Fanerítica
        return mineral.grupo === 'sedimentarias' && mineral.textura === 'faneritica';
      
      default:
        return false;
    }
  }

  kelvinToFahrenheit(kelvin: number): number {
    return (kelvin - 273.15) * 9/5 + 32;
  }

  kelvinToCelsius(kelvin: number): number {
    return kelvin - 273.15;
  }
}
