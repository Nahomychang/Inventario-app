import { Router } from "express";
import equipmentRoutes from "./equipment.routes";
import userRoutes from "./user.routes";

const router = Router();

router.use("/equipos", equipmentRoutes);
router.use("/users", userRoutes);
export default router;
