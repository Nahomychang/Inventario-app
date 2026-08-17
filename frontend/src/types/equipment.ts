export enum TipoEquipo {
  LAPTOP = "Laptop",
  DESKTOP = "Desktop",
  MONITOR = "Monitor",
  TECLADO = "Teclado",
  MOUSE = "Mouse",
  IMPRESORA = "Impresora",
  PROYECTOR = "Proyector",
  OTRO = "Otro",
}

export enum EstadoEquipo {
  OPERATIVO = "Operativo",
  EN_MANTENIMIENTO = "En Mantenimiento",
  FUERA_DE_SERVICIO = "Fuera de Servicio",
  DADO_DE_BAJA = "Dado de Baja",
}

export interface Equipment {
  id: string;
  nombre: string;
  marca: string;
  tipo: TipoEquipo;
  numeroSerie: string;
  estado: EstadoEquipo;
  ubicacion?: string;
  fechaAdquisicion?: string;
  observaciones?: string;
  createdAt: string;
  updatedAt: string;
}

export type CreateEquipmentInput = Omit<
  Equipment,
  "id" | "createdAt" | "updatedAt"
>;

export type UpdateEquipmentInput = Partial<CreateEquipmentInput>;

export interface ApiErrorResponse {
  message: string;
  errors?: Record<string, string[]>;
}
