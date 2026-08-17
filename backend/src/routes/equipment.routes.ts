import { Router, Request, Response, NextFunction, RequestHandler } from "express";
import {
  getAllEquipments,
  getEquipmentById,
  createEquipment,
  updateEquipment,
  deleteEquipment,
} from "../controllers/equipment.controller";
import { validateBody } from "../middlewares/validate";
import { CreateEquipmentDto, UpdateEquipmentDto } from "../dto/equipment.dto";

const router = Router();

// Envuelve handlers async para propagar errores al errorHandler
const asyncHandler =
  (fn: (req: Request, res: Response, next: NextFunction) => Promise<void>): RequestHandler =>
  (req, res, next) => {
    fn(req, res, next).catch(next);
  };

router.get("/", asyncHandler(getAllEquipments));
router.get("/:id", asyncHandler(getEquipmentById));
router.post("/", validateBody(CreateEquipmentDto), asyncHandler(createEquipment));
router.put("/:id", validateBody(UpdateEquipmentDto), asyncHandler(updateEquipment));
router.delete("/:id", asyncHandler(deleteEquipment));

export default router;
