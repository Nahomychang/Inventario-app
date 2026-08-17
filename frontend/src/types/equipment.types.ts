export interface Equipment {
  id: number;
  nombre: string;
  marca: string;
  estado: 'Operativo' | 'En Mantenimiento' | 'Dado de baja';
  numeroSerie: string;
  fechaCreacion?: string;
}