import {
  IsEnum,
  IsNotEmpty,
  IsOptional,
  IsString,
  IsDateString,
  MaxLength,
} from "class-validator";
import { TipoEquipo, EstadoEquipo } from "../entities/Equipment";

export class CreateEquipmentDto {
  @IsString()
  @IsNotEmpty({ message: "El nombre es obligatorio" })
  @MaxLength(150)
  nombre!: string;

  @IsString()
  @IsNotEmpty({ message: "La marca es obligatoria" })
  @MaxLength(100)
  marca!: string;

  @IsEnum(TipoEquipo, { message: "Tipo de equipo invalido" })
  tipo!: TipoEquipo;

  @IsString()
  @IsNotEmpty({ message: "El numero de serie es obligatorio" })
  @MaxLength(100)
  numeroSerie!: string;

  @IsOptional()
  @IsEnum(EstadoEquipo, { message: "Estado invalido" })
  estado?: EstadoEquipo;

  @IsOptional()
  @IsString()
  @MaxLength(150)
  ubicacion?: string;

  @IsOptional()
  @IsDateString()
  fechaAdquisicion?: string;

  @IsOptional()
  @IsString()
  observaciones?: string;
}

export class UpdateEquipmentDto {
  @IsOptional()
  @IsString()
  @MaxLength(150)
  nombre?: string;

  @IsOptional()
  @IsString()
  @MaxLength(100)
  marca?: string;

  @IsOptional()
  @IsEnum(TipoEquipo, { message: "Tipo de equipo invalido" })
  tipo?: TipoEquipo;

  @IsOptional()
  @IsString()
  @MaxLength(100)
  numeroSerie?: string;

  @IsOptional()
  @IsEnum(EstadoEquipo, { message: "Estado invalido" })
  estado?: EstadoEquipo;

  @IsOptional()
  @IsString()
  @MaxLength(150)
  ubicacion?: string;

  @IsOptional()
  @IsDateString()
  fechaAdquisicion?: string;

  @IsOptional()
  @IsString()
  observaciones?: string;
}
