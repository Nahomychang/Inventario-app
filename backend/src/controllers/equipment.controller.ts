import { Request, Response } from "express";
import { AppDataSource } from "../data-source";
import { Equipment } from "../entities/Equipment";
import { CreateEquipmentDto, UpdateEquipmentDto } from "../dto/equipment.dto";

const equipmentRepository = () => AppDataSource.getRepository(Equipment);

export async function getAllEquipments(
  _req: Request,
  res: Response
): Promise<void> {
  const equipments = await equipmentRepository().find({
    order: { createdAt: "DESC" },
  });
  res.status(200).json(equipments);
}

export async function getEquipmentById(
  req: Request,
  res: Response
): Promise<void> {
  const { id } = req.params;
  const equipment = await equipmentRepository().findOne({ where: { id } });

  if (!equipment) {
    res.status(404).json({ message: `Equipo con id ${id} no encontrado` });
    return;
  }

  res.status(200).json(equipment);
}

export async function createEquipment(
  req: Request,
  res: Response
): Promise<void> {
  const dto = req.body as CreateEquipmentDto;

  const existing = await equipmentRepository().findOne({
    where: { numeroSerie: dto.numeroSerie },
  });

  if (existing) {
    res.status(409).json({
      message: `Ya existe un equipo con el numero de serie ${dto.numeroSerie}`,
    });
    return;
  }

  const equipment = equipmentRepository().create({
    nombre: dto.nombre,
    marca: dto.marca,
    tipo: dto.tipo,
    numeroSerie: dto.numeroSerie,
    estado: dto.estado,
    ubicacion: dto.ubicacion,
    fechaAdquisicion: dto.fechaAdquisicion,
    observaciones: dto.observaciones,
  });

  const saved = await equipmentRepository().save(equipment);
  res.status(201).json(saved);
}

export async function updateEquipment(
  req: Request,
  res: Response
): Promise<void> {
  const { id } = req.params;
  const dto = req.body as UpdateEquipmentDto;

  const equipment = await equipmentRepository().findOne({ where: { id } });

  if (!equipment) {
    res.status(404).json({ message: `Equipo con id ${id} no encontrado` });
    return;
  }

  if (dto.numeroSerie && dto.numeroSerie !== equipment.numeroSerie) {
    const existing = await equipmentRepository().findOne({
      where: { numeroSerie: dto.numeroSerie },
    });
    if (existing) {
      res.status(409).json({
        message: `Ya existe un equipo con el numero de serie ${dto.numeroSerie}`,
      });
      return;
    }
  }

  equipmentRepository().merge(equipment, dto);
  const updated = await equipmentRepository().save(equipment);
  res.status(200).json(updated);
}

export async function deleteEquipment(
  req: Request,
  res: Response
): Promise<void> {
  const { id } = req.params;
  const equipment = await equipmentRepository().findOne({ where: { id } });

  if (!equipment) {
    res.status(404).json({ message: `Equipo con id ${id} no encontrado` });
    return;
  }

  await equipmentRepository().remove(equipment);
  res.status(204).send();
}
