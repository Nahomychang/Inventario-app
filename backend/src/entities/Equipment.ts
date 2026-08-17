import {
  Entity,
  PrimaryGeneratedColumn,
  Column,
  CreateDateColumn,
  UpdateDateColumn,
} from "typeorm";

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

@Entity({ name: "equipments" })
export class Equipment {
  @PrimaryGeneratedColumn("uuid")
  id!: number;

  @Column({ type: "varchar", length: 150, unique: true })
  nombre!: string;

  @Column({ type: "varchar", length: 100 })
  marca!: string;

  @Column({
    type: "enum",
    enum: TipoEquipo,
    default: TipoEquipo.OTRO,
  })
  tipo!: TipoEquipo;

  @Column({ type: "varchar", length: 100, unique: true })
  numeroSerie!: string;

  @Column({
    type: "enum",
    enum: EstadoEquipo,
    default: EstadoEquipo.OPERATIVO,
  })
  estado!: EstadoEquipo;

  @Column({ type: "varchar", length: 150, nullable: true })
  ubicacion?: string;

  @Column({ type: "date", nullable: true })
  fechaAdquisicion?: string;

  @Column({ type: "text", nullable: true })
  observaciones?: string;

  @CreateDateColumn({ name: "created_at" })
  createdAt!: Date;

  @UpdateDateColumn({ name: "updated_at" })
  updatedAt!: Date;
}
