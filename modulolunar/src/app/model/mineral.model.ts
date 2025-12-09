export interface Mineral {
  id: string;
  nombre: string;
  grupo: 'igneas' | 'metamorficas' | 'sedimentarias';
  dureza: number;
  tamanoGrano: 'muy-grueso' | 'grueso' | 'medio' | 'fino';
  clasificacion: 'construccion' | 'ornamentales' | 'utensilios' | 'machacadas';
  tamanoCristales: number;
  temperaturaFormacion: number;
  estructura: string;
  formaGranos: string;
  textura: 'vitrea' | 'afanitica' | 'faneritica';
}

export type CriterioValidacion = 'igneas' | 'metamorficas' | 'sedimentarias';
export type FormatoSalida = 'europeo' | 'americano';
export type TipoFormulario = 'extendido' | 'reducido';